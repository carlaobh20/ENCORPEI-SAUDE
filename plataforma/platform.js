(function () {
  'use strict';
  const D = window.EncorpeiDomain;
  const root = document.getElementById('app');
  const toastEl = document.getElementById('toast');
  const cfg = window.ENCORPEI_PLATFORM_CONFIG || {};
  const esc = D.escapeHtml;
  const state = {
    client: null, user: null, profile: null, professional: null, mode: 'patient',
    authMode: 'login', selectedLink: null, selectedPatient: '', invitePreview: null,
    inviteCode: '', generatedCode: '', factorId: '', factorSecret: '', latestSample: null, recovery: false,
    templates: [], links: [], entries: [], orientations: [], names: {}, proFilter: '', csvRows: [], editingEntry: '', editingTemplate: ''
  };
  let toastTimer, wearableSession = 0, refreshVersion = 0, userGeneration = 0;
  // Clear every account-bound value on sign-out or an account switch, including
  // secrets and unfinished work. Database authorization remains server-side.
  function clearUserState() {
    userGeneration++;
    wearableSession++;
    if (window.EncorpeiWearableH59) window.EncorpeiWearableH59.desconectarH59();
    Object.assign(state, {
      user: null, profile: null, professional: null, mode: 'patient', authMode: 'login',
      selectedLink: null, selectedPatient: '', invitePreview: null, inviteCode: '', generatedCode: '',
      factorId: '', factorSecret: '', latestSample: null, recovery: false, templates: [], links: [],
      entries: [], orientations: [], names: {}, proFilter: '', csvRows: [], editingEntry: '', editingTemplate: ''
    });
  }
  function sameUser(owner, generation, mode) {
    return !!state.user && state.user.id === owner && userGeneration === generation && (!mode || state.mode === mode);
  }
  function toast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 5500);
  }
  function must(result) { if (result.error) throw result.error; return result.data; }
  function friendly(error) {
    const msg = String(error && error.message || error || 'Não foi possível concluir.');
    if (/invalid login credentials/i.test(msg)) return 'E-mail ou senha inválidos.';
    if (/email not confirmed/i.test(msg)) return 'Confirme seu e-mail antes de entrar.';
    if (/duplicate key|unique constraint/i.test(msg)) return 'Este vínculo ou registro já existe.';
    if (/row-level security|permission denied|not authorized/i.test(msg)) return 'Operação não autorizada. Verifique seu acesso.';
    if (/fetch|network/i.test(msg)) return 'Não foi possível conectar. Confira a internet e tente novamente.';
    return msg.length > 180 ? 'Não foi possível concluir. Tente novamente.' : msg;
  }
  function checked(form, name) { return [...form.querySelectorAll('input[name="' + name + '"]:checked')].map(x => x.value); }
  function boxes(name, selected, allowed) {
    const chosen = new Set(selected || []);
    return D.normalizeList(allowed).map(key => `<label class="check"><input type="checkbox" name="${esc(name)}" value="${esc(key)}" ${chosen.has(key) ? 'checked' : ''}><span>${esc(D.categories[key])}</span></label>`).join('');
  }
  function chips(items) {
    const selected = D.normalizeList(items);
    return selected.length ? `<div class="modules">${selected.map(x => `<span>${esc(D.categories[x])}</span>`).join('')}</div>` : '<span class="muted">Nenhuma categoria selecionada</span>';
  }
  function section(title, subtitle) { return `<div class="section-head"><h2>${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ''}</div>`; }
  function formatDate(date) { const d = new Date(date); return Number.isNaN(d.getTime()) ? 'Data indisponível' : d.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }); }
  async function importedId(patient, row) {
    if (!window.crypto || !window.crypto.subtle) throw new Error('A importação exige conexão segura (HTTPS).');
    const payload = [patient, row.category, row.label, row.value, row.recorded_at].join('|');
    const hash = new Uint8Array(await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(payload)));
    hash[6] = (hash[6] & 15) | 64; hash[8] = (hash[8] & 63) | 128;
    const hex = Array.from(hash.slice(0, 16), n => n.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
  }
  function stateFrame() {
    return `<div class="toolbar"><span class="pill">${esc(state.profile ? state.profile.display_name : state.user.email || 'Minha conta')}</span><span class="spacer"></span><button class="btn small ${state.mode === 'patient' ? 'primary' : ''}" data-action="patient-mode">Minha saúde</button><button class="btn small ${state.mode === 'professional' ? 'primary' : ''}" data-action="professional-mode">Área profissional</button><button class="btn small" data-action="logout">Sair</button></div>`;
  }
  function notice() { return '<div class="notice"><strong>Importante:</strong> este ambiente ainda está em implantação e validação. Não use para emergências nem inclua dados reais até a liberação do piloto.</div>'; }
  function configurationPage(message) {
    root.innerHTML = `<div class="hero"><div class="eyebrow">Encorpei Saúde</div><h1>Cuidado que acompanha você.</h1><p>Um espaço para sua rotina e para a conexão com profissionais da sua confiança.</p></div><div class="notice"><strong>Ambiente em preparação.</strong> ${esc(message)}</div><a class="btn" href="/">Conhecer a demonstração</a>`;
  }
  function authPage() {
    const signing = state.authMode === 'signup';
    const reset = state.authMode === 'reset';
    root.innerHTML = `<div class="hero"><div class="eyebrow">Sua saúde em um só lugar</div><h1>Uma rotina mais simples. Um cuidado mais conectado.</h1><p>Organize sua evolução e escolha o que compartilhar com seus profissionais.</p></div>${notice()}<div class="grid two"><section class="card stack"><h2>${reset ? 'Recuperar acesso' : signing ? 'Criar conta' : 'Entrar na sua conta'}</h2><form id="auth-form" class="stack"><label>E-mail<input type="email" name="email" autocomplete="email" required></label>${reset ? '' : `<label>Senha<input type="password" name="password" autocomplete="${signing ? 'new-password' : 'current-password'}" ${signing ? 'minlength="10"' : ''} required></label>`}<button class="btn primary" type="submit">${reset ? 'Enviar instruções' : signing ? 'Criar minha conta' : 'Entrar'}</button></form><div class="toolbar"><button class="quiet" data-action="toggle-auth">${signing ? 'Já tenho conta' : 'Criar uma conta'}</button>${!reset ? '<button class="quiet" data-action="reset-auth">Esqueci minha senha</button>' : '<button class="quiet" data-action="login-auth">Voltar ao acesso</button>'}</div><p class="hint">A mesma conta pode usar a área pessoal e solicitar acesso profissional. A aprovação profissional ocorre separadamente.</p></section><section class="card"><div class="eyebrow">Como funciona</div><h2>Você decide com quem compartilhar.</h2><p>Seu profissional prepara um modelo de acompanhamento. Ao receber o código, você revisa as informações solicitadas e escolhe o que autorizar.</p><div class="separator"></div><p>O aplicativo não substitui avaliação profissional nem atendimento de urgência.</p></section></div>`;
  }
  function profilePage() {
    root.innerHTML = `${notice()}<div class="grid two"><section class="card stack"><div class="eyebrow">Primeiro acesso</div><h2>Como podemos chamar você?</h2><form id="profile-form" class="stack"><label>Nome<input name="name" minlength="2" maxlength="100" required autocomplete="name"></label><button class="btn primary">Continuar</button></form><button class="quiet" data-action="logout">Sair da conta</button></section></div>`;
  }
  function recoveryPage() {
    root.innerHTML = `${notice()}<div class="grid two"><section class="card stack"><h2>Escolha uma nova senha</h2><form id="new-password-form" class="stack"><label>Nova senha<input name="password" type="password" minlength="10" autocomplete="new-password" required></label><button class="btn primary">Salvar nova senha</button></form></section></div>`;
  }
  function proRequestPage() {
    const options = Object.entries(D.specialties).map(([key, spec]) => `<option value="${esc(key)}">${esc(spec.label)}</option>`).join('');
    root.innerHTML = `${stateFrame()}${notice()}<div class="hero"><div class="eyebrow">Área profissional</div><h1>Crie uma experiência para cada paciente.</h1><p>Antes de liberar o painel, vamos verificar seu registro profissional.</p></div><div class="grid two"><section class="card stack"><h2>Solicitar acesso</h2><form id="pro-request-form" class="stack"><label>Profissão ou especialidade<select name="specialty" required>${options}</select></label><label>Registro profissional<input name="registration" minlength="3" maxlength="80" placeholder="Conselho, número e UF" required></label><button class="btn primary">Enviar solicitação</button></form><p class="hint">O envio não aprova automaticamente seu acesso. Os dados serão verificados antes da liberação.</p></section></div>`;
  }
  function pendingPage() {
    const rejected = state.professional && state.professional.verification_status === 'rejected';
    root.innerHTML = `${stateFrame()}${notice()}<div class="hero"><div class="eyebrow">Área profissional</div><h1>${rejected ? 'Cadastro não aprovado.' : 'Cadastro em análise.'}</h1><p>${rejected ? 'Entre em contato com a equipe responsável para revisar seu cadastro.' : 'Seu registro está aguardando verificação. A área profissional será liberada após a análise e a configuração do segundo fator.'}</p></div><div class="card"><p>Enquanto isso, você pode conhecer sua área pessoal.</p><button class="btn" data-action="patient-mode">Ir para minha saúde</button></div>`;
  }
  async function showMfa(expectedVersion) {
    const level = must(await state.client.auth.mfa.getAuthenticatorAssuranceLevel());
    if (expectedVersion != null && expectedVersion !== refreshVersion) return true;
    if (level.currentLevel === 'aal2') return false;
    const factors = must(await state.client.auth.mfa.listFactors());
    if (expectedVersion != null && expectedVersion !== refreshVersion) return true;
    const verified = (factors.totp || []).find(f => f.status === 'verified');
    if (verified) state.factorId = verified.id;
    root.innerHTML = `${stateFrame()}${notice()}<div class="grid two"><section class="card stack"><div class="eyebrow">Segurança profissional</div><h2>Confirme seu segundo fator</h2><p>Use um aplicativo autenticador para proteger o acesso aos dados dos pacientes.</p>${state.factorSecret ? `<p>Adicione esta chave ao seu autenticador:</p><p class="big-code">${esc(state.factorSecret)}</p>` : ''}${state.factorId ? '<form id="mfa-form" class="stack"><label>Código de 6 dígitos<input name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required autocomplete="one-time-code"></label><button class="btn primary">Confirmar código</button></form>' : '<button class="btn primary" data-action="enroll-mfa">Configurar autenticador</button>'}<p class="hint">Esse código é gerado pelo aplicativo autenticador. Nunca compartilhe a chave com outras pessoas.</p></section></div>`;
    return true;
  }
  function patientPage() {
    const active = state.links.filter(x => !x.revoked_at);
    const selected = active.find(x => x.id === state.selectedLink);
    const modules = D.visibleModules(selected);
    const shown = state.entries.filter(entry => modules.includes(entry.category));
    const linkOptions = active.map(l => `<option value="${esc(l.id)}" ${selected && l.id === selected.id ? 'selected' : ''}>${esc(state.names[l.professional_id] || 'Profissional')} · ${esc(l.template_name)}</option>`).join('');
    const editing = shown.find(e => e.id === state.editingEntry && e.source === 'manual');
    const records = shown.slice(0, 20).map(e => `<div class="list-row"><div><strong>${esc(e.label)}</strong><div class="muted">${esc(D.categories[e.category] || e.category)} · ${esc(formatDate(e.recorded_at))} · ${e.source === 'wearable' ? 'Dispositivo, estimativa' : 'Informado por você'}</div><div class="toolbar">${e.source === 'manual' ? `<button class="quiet" data-action="edit-entry" data-id="${esc(e.id)}">Editar</button>` : ''}<button class="quiet" data-action="delete-entry" data-id="${esc(e.id)}">Excluir</button></div></div><span>${esc(e.value)}</span></div>`).join('');
    const orientations = state.orientations.slice(0, 8).map(o => `<div class="list-row"><div><strong>${esc(state.names[o.professional_id] || 'Profissional')}</strong><div class="muted">${esc(formatDate(o.created_at))} · ${esc(D.categories[o.category] || o.category)}</div><p>${esc(o.body)}</p></div></div>`).join('');
    const linkCards = active.map(l => `<div class="list-row"><div><strong>${esc(state.names[l.professional_id] || 'Profissional')}</strong><div class="muted">Modelo: ${esc(l.template_name)}</div><div class="hint">Compartilhado com este profissional:</div>${chips(l.approved_scopes)}<details><summary>Alterar compartilhamento</summary><form class="scope-form stack" data-link="${esc(l.id)}">${boxes('scopes', l.approved_scopes, l.approved_scopes)}<button class="btn small">Salvar permissões</button></form><p class="hint">Você pode retirar permissões aqui. Para acrescentar novas categorias, peça outro convite.</p></details></div><button class="btn small danger" data-action="revoke-link" data-id="${esc(l.id)}">Encerrar vínculo</button></div>`).join('');
    const preview = state.invitePreview;
    const inviteReview = preview ? `<div class="separator"></div><div class="stack"><strong>Convite de ${esc(preview.professional_name)}</strong><p>${esc(D.specialties[preview.specialty]?.label || preview.specialty)} · Modelo ${esc(preview.template_name)}</p><p class="hint">Este modelo organiza as seguintes áreas no seu aplicativo:</p>${chips(preview.modules)}<form id="accept-invite-form" class="stack"><strong>Escolha o que você autoriza compartilhar:</strong>${boxes('scopes', [], preview.requested_scopes)}<p class="hint">As opções começam desmarcadas. Você pode aceitar sem compartilhar categorias e alterar ou encerrar o vínculo depois.</p><button class="btn primary">Aceitar vínculo</button></form></div>` : '';
    const options = modules.map(k => `<option value="${esc(k)}" ${editing && editing.category === k ? 'selected' : ''}>${esc(D.categories[k])}</option>`).join('');
    const entryForm = modules.length ? `<form id="entry-form" class="stack"><label>Categoria<select name="category">${options}</select></label><label>O que deseja registrar?<input name="label" maxlength="100" placeholder="Ex.: Peso, caminhada ou lembrete" value="${esc(editing ? editing.label : '')}" required></label><label>Informação<input name="value" maxlength="1000" placeholder="Ex.: 80 kg" value="${esc(editing ? editing.value : '')}" required></label>${editing ? '<p class="hint">Alterar a categoria pode mudar quais profissionais veem este registro.</p>' : ''}<div class="toolbar"><button class="btn primary">${editing ? 'Salvar alterações' : 'Salvar registro'}</button>${editing ? '<button type="button" class="quiet" data-action="cancel-edit-entry">Cancelar</button>' : ''}</div></form>` : '<p>Nenhuma área selecionada neste modelo. Selecione “Todos os meus dados” para registrar sua rotina.</p>';
    const csvPreview = state.csvRows.length ? `<p class="hint">${state.csvRows.length} registro(s) reconhecidos. Confira os primeiros antes de importar:</p><div class="list">${state.csvRows.slice(0,4).map(row => `<div class="list-row"><span>${esc(row.label)} · ${esc(formatDate(row.recorded_at))}</span><strong>${esc(row.value)}</strong></div>`).join('')}</div><button class="btn" data-action="import-csv">Importar registros</button>` : '';
    root.innerHTML = `${stateFrame()}${notice()}<div class="hero"><div class="eyebrow">Meu acompanhamento</div><h1>Olá, ${esc(state.profile.display_name.split(' ')[0])}.</h1><p>Seus registros, sua rotina e sua equipe em um só lugar.</p></div><div class="grid two"><section class="card stack"><h2>Minha experiência</h2><label>Visualização<select id="patient-view"><option value="">Todos os meus dados</option>${linkOptions}</select></label><p class="hint">O modelo organiza esta tela. Você sempre pode voltar para todos os seus dados.</p>${chips(modules)}</section><section class="card stack"><h2>Entrar com um código</h2><p>Digite o código recebido do profissional para revisar o convite.</p><form id="preview-invite-form" class="stack"><label>Código do convite<input name="code" maxlength="48" required autocomplete="off" spellcheck="false"></label><button class="btn">Ver convite</button></form>${inviteReview}</section></div>${section('Minha rotina','Registros informados por você')}<div class="grid two"><section class="card"><h3>${editing ? 'Editar registro' : 'Adicionar registro'}</h3>${entryForm}</section><section class="card"><h3>Registros recentes</h3><div class="list">${records || '<p class="empty">Nenhum registro nesta visualização.</p>'}</div></section></div>${section('Minha equipe','O compartilhamento é controlado por você')}<section class="card"><div class="list">${linkCards || '<p class="empty">Você ainda não vinculou um profissional.</p>'}</div></section>${section('Orientações recebidas','Registros enviados por profissionais vinculados')}<section class="card"><div class="list">${orientations || '<p class="empty">Nenhuma orientação registrada.</p>'}</div></section>${section('Dispositivo','Conexão experimental em navegadores compatíveis')}<div class="grid two"><section class="card stack"><h3>Frequência cardíaca por Bluetooth</h3><p>A disponibilidade depende da pulseira e do navegador. O valor não é um diagnóstico e não substitui um equipamento clínico.</p><div class="toolbar"><button class="btn" data-action="connect-wearable">Conectar dispositivo</button><button class="btn" data-action="save-wearable" ${state.latestSample ? '' : 'disabled'}>Salvar última leitura</button></div><div id="wearable-status" class="state">${state.latestSample ? esc(state.latestSample.bpm + ' bpm · ' + state.latestSample.deviceName) : 'Nenhuma leitura recebida nesta sessão.'}</div></section><section class="card stack"><h3>Importar arquivo CSV</h3><p>O arquivo deve ter colunas data, tipo e valor. Revise os dados antes de salvar.</p><form id="csv-form" class="stack"><label>Arquivo CSV<input type="file" name="file" accept=".csv,text/csv" required></label><button class="btn">Ver prévia</button></form>${csvPreview}<p class="hint">Valores de dispositivos são identificados como estimativas e não são laudos ou diagnósticos.</p></section></div>`;
  }
  function professionalPage() {
    const spec = D.specialties[state.professional.specialty];
    const presets = D.templateFor(state.professional.specialty);
    const moduleChoices = D.normalizeList([...spec.scopes, ...spec.modules]);
    const editing = state.templates.find(t => t.id === state.editingTemplate);
    const templateCards = state.templates.map(t => `<div class="list-row"><div><strong>${esc(t.name)}</strong><div class="hint">Áreas do aplicativo</div>${chips(t.modules)}<div class="hint">Categorias a solicitar ao paciente</div>${chips(t.requested_scopes)}<div class="toolbar"><button class="quiet" data-action="edit-template" data-id="${esc(t.id)}">Editar modelo</button><button class="quiet" data-action="delete-template" data-id="${esc(t.id)}">Excluir modelo</button></div></div><button class="btn small" data-action="create-invite" data-id="${esc(t.id)}">Gerar código</button></div>`).join('');
    const activeLinks = state.links.filter(x => !x.revoked_at);
    const linkCards = activeLinks.map(l => `<div class="list-row"><div><strong>${esc(state.names[l.patient_id] || 'Paciente')}</strong><div class="muted">Modelo: ${esc(l.template_name)}</div><div class="hint">Categorias autorizadas pelo paciente</div>${chips(l.approved_scopes)}<details><summary>Personalizar aplicativo</summary><form class="module-form stack" data-link="${esc(l.id)}">${boxes('modules', l.modules, moduleChoices)}<button class="btn small">Salvar modelo deste paciente</button></form><p class="hint">Esta alteração organiza a tela do paciente. Ela não concede novos acessos aos dados dele.</p></details></div><button class="btn small" data-action="open-patient" data-id="${esc(l.patient_id)}">Abrir</button></div>`).join('');
    const selectedLink = activeLinks.find(l => l.patient_id === state.selectedPatient);
    const records = state.entries.filter(e => !state.proFilter || e.category === state.proFilter).map(e => `<div class="list-row"><div><strong>${esc(e.label)}</strong><div class="muted">${esc(D.categories[e.category] || e.category)} · ${esc(formatDate(e.recorded_at))} · ${e.source === 'wearable' ? 'Dispositivo, estimativa' : 'Informado pela pessoa'}</div></div><span>${esc(e.value)}</span></div>`).join('');
    const filterOptions = selectedLink ? D.normalizeList(selectedLink.approved_scopes).map(x => `<option value="${esc(x)}" ${state.proFilter === x ? 'selected' : ''}>${esc(D.categories[x])}</option>`).join('') : '';
    const patientPanel = selectedLink ? `${section('Paciente: ' + (state.names[selectedLink.patient_id] || 'paciente'),'Somente categorias autorizadas')}<div class="grid two"><section class="card"><h3>Registros compartilhados</h3><label>Como você deseja visualizar<select id="professional-filter"><option value="">Todas as categorias autorizadas</option>${filterOptions}</select></label><div class="separator"></div>${records || '<p class="empty">Nenhum registro disponível nesta seleção.</p>'}</section><section class="card"><h3>Registrar orientação</h3>${selectedLink.approved_scopes.length ? `<form id="orientation-form" class="stack"><label>Categoria<select name="category">${D.normalizeList(selectedLink.approved_scopes).map(x => `<option value="${esc(x)}">${esc(D.categories[x])}</option>`).join('')}</select></label><label>Orientação<textarea name="body" maxlength="2000" required></textarea></label><button class="btn primary">Enviar orientação ao paciente</button></form>` : '<p>Nenhuma categoria foi compartilhada pelo paciente.</p>'}</section></div>` : '';
    root.innerHTML = `${stateFrame()}${notice()}<div class="hero"><div class="eyebrow">Painel profissional · ${esc(spec.label)}</div><h1>Um cuidado conectado, do seu jeito.</h1><p>Crie modelos, convide seus pacientes e acompanhe apenas os dados autorizados.</p></div><div class="grid two"><section class="card stack"><h2>${editing ? 'Editar modelo' : 'Criar modelo'}</h2><form id="template-form" class="stack"><label>Nome do modelo<input name="name" minlength="2" maxlength="100" placeholder="Ex.: Acompanhamento preventivo" value="${esc(editing ? editing.name : '')}" required></label><div><strong>Áreas que aparecem para o paciente</strong><p class="hint">O paciente pode retornar à visualização completa dos próprios dados.</p>${boxes('modules', editing ? editing.modules : presets.modules, moduleChoices)}</div><div><strong>Dados que você deseja solicitar</strong><p class="hint">O paciente decide o que compartilhar ao aceitar o convite.</p>${boxes('scopes', editing ? editing.requested_scopes : presets.requested_scopes, spec.scopes)}</div>${editing ? '<p class="hint">As alterações valem para novos convites. Convites já criados e vínculos existentes mantêm suas escolhas anteriores.</p>' : ''}<div class="toolbar"><button class="btn primary">${editing ? 'Salvar alterações' : 'Salvar modelo'}</button>${editing ? '<button type="button" class="quiet" data-action="cancel-edit-template">Cancelar</button>' : ''}</div></form></section><section class="card stack"><h2>Convite do paciente</h2>${state.generatedCode ? `<p>Envie este código diretamente ao paciente. Ele expira em 7 dias e só pode ser usado uma vez.</p><div class="big-code">${esc(state.generatedCode)}</div><button class="btn" data-action="copy-code">Copiar código</button><p class="hint">O código é exibido somente agora. Gere outro se precisar.</p>` : '<p>Depois de criar um modelo, use “Gerar código” para convidar uma pessoa.</p>'}<div class="separator"></div><p>O paciente deve criar a própria conta, visualizar o convite e autorizar o compartilhamento.</p></section></div>${section('Meus modelos','Escolha um modelo para gerar um convite')}<section class="card"><div class="list">${templateCards || '<p class="empty">Nenhum modelo criado ainda.</p>'}</div></section>${section('Meus pacientes','Vínculos ativos')}<section class="card"><div class="list">${linkCards || '<p class="empty">Nenhum paciente vinculado ainda.</p>'}</div></section>${patientPanel}`;
  }
  async function loadData(user, mode, selectedPatient) {
    const result = { profile: null, professional: null, names: {}, templates: [], links: [], entries: [], orientations: [] };
    result.profile = must(await state.client.from('es_profiles').select('id,display_name').eq('id', user.id).maybeSingle());
    if (!result.profile) return result;
    result.professional = must(await state.client.from('es_professionals').select('user_id,specialty,registration,verification_status').eq('user_id', user.id).maybeSingle());
    result.names = { [user.id]: result.profile.display_name };
    if (mode === 'professional') {
      if (!result.professional || result.professional.verification_status !== 'active') return result;
      const level = must(await state.client.auth.mfa.getAuthenticatorAssuranceLevel());
      if (level.currentLevel !== 'aal2') return result;
      result.templates = must(await state.client.from('es_templates').select('*').order('created_at', { ascending: false })) || [];
      result.links = must(await state.client.from('es_links').select('*').eq('professional_id', user.id).is('revoked_at', null)) || [];
      result.entries = selectedPatient ? (must(await state.client.from('es_entries').select('*').eq('patient_id', selectedPatient).order('recorded_at', { ascending: false }).limit(50)) || []) : [];
    } else {
      result.links = must(await state.client.from('es_links').select('*').eq('patient_id', user.id).is('revoked_at', null)) || [];
      result.entries = must(await state.client.from('es_entries').select('*').eq('patient_id', user.id).order('recorded_at', { ascending: false }).limit(50)) || [];
      result.orientations = must(await state.client.from('es_orientations').select('*').eq('patient_id', user.id).order('created_at', { ascending: false }).limit(20)) || [];
    }
    const ids = [...new Set(result.links.map(l => mode === 'professional' ? l.patient_id : l.professional_id))];
    if (ids.length) {
      const profiles = must(await state.client.from('es_profiles').select('id,display_name').in('id', ids)) || [];
      profiles.forEach(p => { result.names[p.id] = p.display_name; });
    }
    return result;
  }
  async function refresh() {
    if (!state.client) return;
    const version = ++refreshVersion;
    const session = must(await state.client.auth.getSession());
    if (version !== refreshVersion) return;
    const nextUser = session.session && session.session.user;
    if (!nextUser) { clearUserState(); authPage(); return; }
    if (state.user && state.user.id !== nextUser.id) {
      const recovering = state.recovery;
      clearUserState();
      state.recovery = recovering;
      root.innerHTML = '<p>Preparando sua experiência…</p>';
    }
    state.user = nextUser;
    if (state.recovery) { recoveryPage(); return; }
    const user = state.user, mode = state.mode, selectedPatient = state.selectedPatient;
    const result = await loadData(user, mode, selectedPatient);
    if (version !== refreshVersion || !state.user || state.user.id !== user.id || state.mode !== mode || state.selectedPatient !== selectedPatient) return;
    Object.assign(state, result);
    if (mode === 'patient' && state.selectedLink === null) state.selectedLink = state.links.length ? state.links[0].id : '';
    if (!state.profile) { profilePage(); return; }
    if (state.mode === 'patient') { patientPage(); return; }
    if (!state.professional) { proRequestPage(); return; }
    if (state.professional.verification_status !== 'active') { pendingPage(); return; }
    if (await showMfa(version)) return;
    if (version !== refreshVersion) return;
    professionalPage();
  }
  async function run(handler) {
    try { await handler(); } catch (e) { toast(friendly(e)); }
  }
  root.addEventListener('click', event => {
    const el = event.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    run(async () => {
      if (action === 'toggle-auth') { state.authMode = state.authMode === 'signup' ? 'login' : 'signup'; authPage(); }
      if (action === 'reset-auth') { state.authMode = 'reset'; authPage(); }
      if (action === 'login-auth') { state.authMode = 'login'; authPage(); }
      if (action === 'logout') { must(await state.client.auth.signOut()); refreshVersion++; clearUserState(); authPage(); }
      if (action === 'patient-mode') { state.mode = 'patient'; state.selectedPatient = ''; state.generatedCode = ''; state.editingTemplate = ''; await refresh(); }
      if (action === 'professional-mode') { wearableSession++; if (window.EncorpeiWearableH59) window.EncorpeiWearableH59.desconectarH59(); state.latestSample = null; state.csvRows = []; state.editingEntry = ''; state.mode = 'professional'; state.invitePreview = null; state.inviteCode = ''; await refresh(); }
      if (action === 'enroll-mfa') {
        const owner = state.user.id, generation = userGeneration;
        const factors = must(await state.client.auth.mfa.listFactors());
        if (!sameUser(owner, generation, 'professional')) return;
        for (const factor of factors.all || []) if (factor.factor_type === 'totp' && factor.status === 'unverified') {
          must(await state.client.auth.mfa.unenroll({ factorId: factor.id }));
          if (!sameUser(owner, generation, 'professional')) return;
        }
        const data = must(await state.client.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Encorpei Saúde' }));
        if (!sameUser(owner, generation, 'professional')) return;
        state.factorId = data.id; state.factorSecret = data.totp.secret; await showMfa();
      }
      if (action === 'create-invite') {
        const owner = state.user.id, generation = userGeneration;
        const code = must(await state.client.rpc('es_create_invite', { p_template: el.dataset.id }));
        if (!sameUser(owner, generation, 'professional')) return;
        state.generatedCode = code; professionalPage();
      }
      if (action === 'copy-code') { await navigator.clipboard.writeText(state.generatedCode); toast('Código copiado.'); }
      if (action === 'edit-template') {
        if (state.mode !== 'professional' || !state.templates.some(t => t.id === el.dataset.id)) return;
        state.editingTemplate = el.dataset.id; professionalPage();
      }
      if (action === 'cancel-edit-template') { state.editingTemplate = ''; professionalPage(); }
      if (action === 'delete-template') {
        const template = state.templates.find(t => t.id === el.dataset.id);
        if (state.mode !== 'professional' || !template || !window.confirm('Excluir este modelo? Convites já gerados continuam válidos até expirarem e pacientes vinculados não são alterados.')) return;
        const owner = state.user.id, generation = userGeneration;
        const removed = must(await state.client.from('es_templates').delete().eq('id', template.id).eq('professional_id', owner).select('id'));
        if (!sameUser(owner, generation, 'professional')) return;
        if (!removed || removed.length !== 1) throw new Error('Não foi possível excluir este modelo. Atualize a tela e tente novamente.');
        if (state.editingTemplate === template.id) state.editingTemplate = '';
        await refresh(); toast('Modelo excluído.');
      }
      if (action === 'open-patient') { state.selectedPatient = el.dataset.id; state.proFilter = ''; await refresh(); }
      if (action === 'edit-entry') {
        if (state.mode !== 'patient' || !state.entries.some(e => e.id === el.dataset.id && e.source === 'manual')) return;
        state.editingEntry = el.dataset.id; patientPage();
      }
      if (action === 'cancel-edit-entry') { state.editingEntry = ''; patientPage(); }
      if (action === 'delete-entry') {
        const entry = state.entries.find(e => e.id === el.dataset.id);
        if (state.mode !== 'patient' || !entry || !window.confirm('Excluir este registro? Não é possível desfazer.')) return;
        const owner = state.user.id, generation = userGeneration;
        const removed = must(await state.client.from('es_entries').delete().eq('id', entry.id).eq('patient_id', owner).select('id'));
        if (!sameUser(owner, generation, 'patient')) return;
        if (!removed || removed.length !== 1) throw new Error('Não foi possível excluir este registro. Atualize a tela e tente novamente.');
        if (state.editingEntry === entry.id) state.editingEntry = '';
        await refresh(); toast('Registro excluído.');
      }
      if (action === 'revoke-link' && window.confirm('Encerrar este vínculo e impedir novos acessos do profissional?')) { must(await state.client.rpc('es_revoke_link', { p_link: el.dataset.id })); if (state.selectedLink === el.dataset.id) state.selectedLink = ''; await refresh(); toast('Vínculo encerrado.'); }
      if (action === 'connect-wearable') {
        if (!window.EncorpeiWearableH59) throw new Error('Conexão Bluetooth indisponível.');
        window.EncorpeiWearableH59.desconectarH59();
        const owner = state.user.id, connection = ++wearableSession;
        await window.EncorpeiWearableH59.conectarH59({
          onStatus: function (_, message) { if (connection !== wearableSession) return; const status = document.getElementById('wearable-status'); if (status) status.textContent = message; },
          onSample: function (sample) { if (connection !== wearableSession || !state.user || state.user.id !== owner || state.mode !== 'patient') return; state.latestSample = sample; const status = document.getElementById('wearable-status'); if (status) status.textContent = sample.bpm + ' bpm · ' + sample.deviceName + ' · estimativa, sem finalidade diagnóstica'; const button = root.querySelector('[data-action="save-wearable"]'); if (button) button.disabled = false; }
        });
        if (connection !== wearableSession) window.EncorpeiWearableH59.desconectarH59();
      }
      if (action === 'save-wearable') {
        const s = state.latestSample;
        if (!s || !Number.isFinite(s.bpm)) throw new Error('Aguarde uma leitura do dispositivo.');
        must(await state.client.from('es_entries').insert({ patient_id: state.user.id, category: 'cardiaco', label: 'Frequência cardíaca', value: s.bpm + ' bpm', source: 'wearable', recorded_at: s.at }));
        state.latestSample = null; await refresh(); toast('Leitura salva como estimativa do dispositivo.');
      }
      if (action === 'import-csv') {
        if (!state.csvRows.length) throw new Error('Selecione um arquivo antes de importar.');
        const owner = state.user.id, generation = userGeneration;
        const rows = await Promise.all(state.csvRows.map(async row => ({ ...row, id: await importedId(owner, row), patient_id: owner })));
        if (!sameUser(owner, generation, 'patient')) return;
        must(await state.client.from('es_entries').upsert(rows, { onConflict: 'id', ignoreDuplicates: true }));
        if (!sameUser(owner, generation, 'patient')) return;
        state.csvRows = []; await refresh(); toast('Importação concluída. Registros repetidos foram ignorados.');
      }
    });
  });
  root.addEventListener('change', event => {
    if (event.target.id === 'patient-view') { state.selectedLink = event.target.value; state.editingEntry = ''; patientPage(); }
    if (event.target.id === 'professional-filter') { state.proFilter = event.target.value; professionalPage(); }
  });
  root.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.target;
    const fields = new FormData(form);
    run(async () => {
      if (form.id === 'auth-form') {
        const email = String(fields.get('email') || '').trim();
        const password = String(fields.get('password') || '');
        if (state.authMode === 'reset') { must(await state.client.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/plataforma/' })); toast('Se o endereço estiver cadastrado, enviaremos instruções.'); }
        else if (state.authMode === 'signup') {
          const data = must(await state.client.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin + '/plataforma/' } }));
          if (!data.session) { toast('Confira seu e-mail para confirmar o cadastro.'); state.authMode = 'login'; authPage(); } else await refresh();
        } else { must(await state.client.auth.signInWithPassword({ email, password })); await refresh(); }
      }
      if (form.id === 'profile-form') { must(await state.client.from('es_profiles').insert({ id: state.user.id, display_name: String(fields.get('name')).trim() })); await refresh(); }
      if (form.id === 'new-password-form') { must(await state.client.auth.updateUser({ password: String(fields.get('password')) })); state.recovery = false; await refresh(); toast('Senha atualizada.'); }
      if (form.id === 'pro-request-form') {
        must(await state.client.from('es_professionals').insert({ user_id: state.user.id, specialty: fields.get('specialty'), registration: String(fields.get('registration')).trim() }));
        await refresh(); toast('Solicitação registrada para análise.');
      }
      if (form.id === 'mfa-form') { must(await state.client.auth.mfa.challengeAndVerify({ factorId: state.factorId, code: String(fields.get('code')).trim() })); state.factorId = ''; state.factorSecret = ''; await refresh(); }
      if (form.id === 'template-form') {
        const owner = state.user.id, generation = userGeneration, scopes = checked(form, 'scopes');
        const existing = state.templates.find(t => t.id === state.editingTemplate);
        const name = String(fields.get('name') || '').trim();
        if (name.length < 2 || name.length > 100) throw new Error('Informe um nome com 2 a 100 caracteres.');
        if (!D.canRequest(state.professional.specialty, scopes)) throw new Error('Selecione apenas dados permitidos para sua profissão.');
        if (state.editingTemplate && !existing) throw new Error('Modelo indisponível. Atualize a tela e tente novamente.');
        const values = { name, modules: checked(form, 'modules'), requested_scopes: scopes };
        if (existing) {
          const updated = must(await state.client.from('es_templates').update(values).eq('id', existing.id).eq('professional_id', owner).select('id'));
          if (!sameUser(owner, generation, 'professional')) return;
          if (!updated || updated.length !== 1) throw new Error('Não foi possível atualizar este modelo.');
        } else {
          must(await state.client.from('es_templates').insert({ professional_id: owner, ...values }));
          if (!sameUser(owner, generation, 'professional')) return;
        }
        state.editingTemplate = ''; await refresh(); toast(existing ? 'Modelo atualizado.' : 'Modelo salvo.');
      }
      if (form.id === 'preview-invite-form') {
        const code = D.normalizeCode(fields.get('code'));
        if (!D.validCode(code)) throw new Error('Confira o código recebido.');
        const owner = state.user.id, generation = userGeneration;
        const data = must(await state.client.rpc('es_preview_invite', { p_code: code }));
        if (!sameUser(owner, generation, 'patient')) return;
        if (!data || !data.length) throw new Error('Convite inválido, expirado ou já utilizado.');
        state.inviteCode = code; state.invitePreview = data[0]; patientPage();
      }
      if (form.id === 'accept-invite-form') {
        const owner = state.user.id, generation = userGeneration;
        const link = must(await state.client.rpc('es_accept_invite', { p_code: state.inviteCode, p_scopes: checked(form, 'scopes') }));
        if (!sameUser(owner, generation, 'patient')) return;
        state.selectedLink = link; state.inviteCode = ''; state.invitePreview = null; await refresh(); toast('Vínculo criado. Você controla o compartilhamento.');
      }
      if (form.id === 'entry-form') {
        const owner = state.user.id, generation = userGeneration;
        const entry = state.entries.find(e => e.id === state.editingEntry && e.source === 'manual');
        const values = { category: fields.get('category'), label: String(fields.get('label') || '').trim(), value: String(fields.get('value') || '').trim() };
        if (!D.all.includes(values.category) || !values.label || !values.value) throw new Error('Preencha a categoria e os dados do registro.');
        if (state.editingEntry && !entry) throw new Error('Registro indisponível. Atualize a tela e tente novamente.');
        if (entry) {
          const updated = must(await state.client.from('es_entries').update(values).eq('id', entry.id).eq('patient_id', owner).eq('source', 'manual').select('id'));
          if (!sameUser(owner, generation, 'patient')) return;
          if (!updated || updated.length !== 1) throw new Error('Não foi possível atualizar este registro.');
        } else {
          must(await state.client.from('es_entries').insert({ patient_id: owner, ...values, source: 'manual' }));
          if (!sameUser(owner, generation, 'patient')) return;
        }
        state.editingEntry = ''; await refresh(); toast(entry ? 'Registro atualizado.' : 'Registro salvo.');
      }
      if (form.id === 'csv-form') {
        const file = fields.get('file');
        if (!file || !file.size || file.size > 1000000) throw new Error('Escolha um CSV de até 1 MB.');
        const owner = state.user.id, generation = userGeneration, contents = await file.text();
        if (!sameUser(owner, generation, 'patient')) return;
        const parsed = window.EncorpeiWearableH59.parseWearableCsv(contents);
        if (parsed.rows.length > 500) throw new Error('Importe no máximo 500 registros por arquivo.');
        state.csvRows = parsed.rows.map(D.csvRecord).filter(Boolean);
        if (!state.csvRows.length) throw new Error('Nenhum registro reconhecido. Confira os cabeçalhos e as datas.');
        patientPage();
        if (parsed.errors.length || state.csvRows.length < parsed.rows.length) toast('Algumas linhas incompletas ou inválidas foram ignoradas.');
      }
      if (form.id === 'orientation-form') {
        must(await state.client.from('es_orientations').insert({ patient_id: state.selectedPatient, professional_id: state.user.id, category: fields.get('category'), body: String(fields.get('body')).trim() }));
        await refresh(); toast('Orientação registrada.');
      }
      if (form.classList.contains('scope-form')) { must(await state.client.rpc('es_reduce_scopes', { p_link: form.dataset.link, p_scopes: checked(form, 'scopes') })); await refresh(); toast('Compartilhamento atualizado.'); }
      if (form.classList.contains('module-form')) { must(await state.client.rpc('es_set_modules', { p_link: form.dataset.link, p_modules: checked(form, 'modules') })); await refresh(); toast('Modelo do paciente atualizado.'); }
    });
  });
  if (!cfg.supabaseUrl || !cfg.supabasePublishableKey || !window.supabase || !window.supabase.createClient) {
    configurationPage('A conexão segura ainda não foi configurada ou está indisponível.');
    return;
  }
  state.client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, { auth: { storage: window.sessionStorage, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  state.client.auth.onAuthStateChange(event => {
    if (event === 'SIGNED_OUT') { refreshVersion++; clearUserState(); authPage(); }
    if (event === 'PASSWORD_RECOVERY') { state.recovery = true; setTimeout(() => refresh().catch(e => toast(friendly(e))), 0); }
    if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') setTimeout(() => refresh().catch(e => toast(friendly(e))), 0);
  });
  refresh().catch(() => { configurationPage('Não foi possível conectar. Verifique a configuração e tente novamente.'); });
})();
