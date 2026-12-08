# Plano executor do Encorpei Saúde

Atualizado em 08/12/2026. O Mamãe permanece separado. A proposta Card é incorporada ao Saúde por meio de modelos e permissões específicas.

## Etapa 1: base de acompanhamento

**Implementação inicial:** contas Supabase, solicitação profissional sem autoaprovação, MFA TOTP, modelos configuráveis, convites de uso único com prazo, aceite granular pelo paciente, registro pessoal simples, orientações, visualização filtrada e revogação. O banco novo foi aplicado ao projeto `domtibkesnchgmyrecxy` vazio. O código da interface está em `/plataforma/`; o protótipo visual anterior permanece identificado como demonstração.

**Validação realizada:** testes SQL transacionais com usuários fictícios verificaram isolamento de pacientes, inclusive para edição e exclusão, recusa de acesso profissional sem MFA, proibição de dados cardíacos para personal, código de uso único, consentimento limitado, nova autorização e revogação. Os testes foram revertidos sem deixar usuários ou registros fictícios. Em 08/12/2026 o verificador do Supabase não indicou alertas de segurança, mas apontou seis avisos de desempenho em políticas RLS; devem ser corrigidos e testados antes de escala.

**A validar antes de qualquer piloto:** experiência completa com Supabase Auth, verificação de e-mail, recuperação, TOTP e o site publicado; revisão de permissões com contas de teste; análise independente de segurança e validação clínica. O verificador sem alertas não constitui certificação.

## Etapa 2: experiência e operação

1. Definir responsáveis pela verificação de conselhos e um painel administrativo com histórico de decisões e segregação de funções.
2. Criar perfil completo, objetivos, registros estruturados e lembretes efetivos, preservando o controle do paciente. Hoje os registros são textos simples; não há agendamento de notificações.
3. Adicionar documentos em armazenamento privado, com limitações de arquivo e testes das políticas de acesso. Atualmente não há upload de exames reais.
4. Construir métricas e gráficos a partir de dados reais, identificar fonte, data e limitações; criar onboarding, recuperação assistida e suporte.
5. Registrar, monitorar e tratar falhas. Projetar auditoria de acesso abrangente, backup, teste de restauração e resposta a incidentes; os eventos atuais registram apenas alterações de vínculo.

## Etapa 3: dispositivos

O Bluetooth atual é experimental, sujeito a suporte do navegador e do dispositivo e limitado a leitura de frequência cardíaca quando fornecida. Testar desconexão, compatibilidade, precisão, horário e revogação; não anunciar ECG, pressão validada ou supervisão contínua. Planejar aplicativo com recursos nativos para HealthKit e Health Connect e, depois, avaliar contratos e integrações com outras marcas. Não implementar credenciais ou APIs fictícias.

## Etapa 4: cuidado clínico, IA e telemedicina

Definir finalidade, responsável clínico, protocolos, direitos dos pacientes, limites profissionais e enquadramento sanitário antes de acrescentar alertas clínicos, interpretação de exames ou IA. Documentar quem recebe um alerta, horários e o que ocorre se não houver resposta. Telemedicina exige análise clínica, jurídica, contratos, registros e operação de suporte; avaliar fornecedor especializado após o piloto.

## Etapa 5: piloto e escala

Depois dos bloqueios de segurança e clínica: 2–3 profissionais e 10–20 pacientes no total; acompanhar aceite do convite, primeiro registro, uso na quarta semana, utilidade do painel, incidentes e disposição a pagar. Expandir com base em retenção, suporte e custos reais. Preços e projeções existentes no documento histórico são hipóteses, não receitas garantidas.

## Responsabilidades

- Produto e comercial: priorização, entrevistas e relacionamento com profissionais.
- Engenharia: segurança, arquitetura, testes, integrações e operação.
- Responsável clínico: finalidade, linguagem, protocolos e validação de jornadas.
- Privacidade e jurídico: bases legais, contratos, retenção, direitos dos titulares e uso de dados.
