# Encorpei Saúde

Plataforma em construção para acompanhamento da pessoa e conexão com profissionais. O Encorpei Mamãe permanece separado. Este repositório contém duas experiências distintas:

- **`/`**: protótipo com dados fictícios, para demonstração visual. Seus logins, leituras de exame, ECG, supostas análises de IA e dados clínicos não representam operação real. Não inserir dados de pacientes.
- **`/plataforma/`**: primeira implementação de contas, modelos de acompanhamento, convites, compartilhamento e registros. Ainda está em implantação e não foi liberada para uso clínico nem para dados reais.

## O que foi implementado na nova área

- Cadastro e autenticação por Supabase Auth; recuperação de acesso e configuração de nome.
- Solicitação de acesso profissional sujeita à verificação por responsável. O usuário não pode aprovar a própria solicitação.
- Segundo fator TOTP na área profissional; no banco, o acesso profissional exige autenticação com nível `aal2` e registro ativo.
- Modelos por profissional, com criação, edição e exclusão: áreas exibidas ao paciente e categorias solicitadas. Edições valem para novos convites; convites já criados e vínculos existentes não são alterados automaticamente. O modelo é individualizado por vínculo e o paciente pode visualizar os próprios dados completos.
- Convite com código aleatório, validade de sete dias e uso único; o paciente escolhe quais categorias solicitadas quer compartilhar. É possível reduzir permissões, encerrar o vínculo e aceitar um novo convite para revisar as escolhas.
- Registros pessoais simples, com edição de informações manuais e exclusão pelo próprio paciente; visões autorizadas ao profissional e orientações registradas pelo profissional. Leituras de dispositivo não são editáveis, preservando a indicação da fonte. Não há alertas clínicos automáticos ou promessa de monitoramento contínuo.
- Conexão experimental Web Bluetooth para frequência cardíaca em dispositivos e navegadores compatíveis, além de importação de CSV com prévia, limite de tamanho e deduplicação. Datas de CSV sem fuso usam o horário local do dispositivo que faz a importação. Sem finalidade diagnóstica, sem sincronização em segundo plano e ainda sem validação em aparelhos físicos.

O código tenta conectar as telas ao Supabase informado. A jornada completa ainda precisa ser testada no ambiente publicado com contas de teste reais do Auth, confirmação de e-mail, aprovação profissional e TOTP. Não há integração implementada com Apple HealthKit, Android Health Connect, fornecedores de wearables, IA, prontuários externos ou telemedicina.

## Configuração e banco

O projeto `domtibkesnchgmyrecxy` estava vazio no início deste trabalho. A estrutura de `supabase/sql/acompanhamento_v1.sql` foi aplicada nesse projeto em 08/12/2026 com a migration `encorpei_acompanhamento_v1` (versão `20261208125559`). As seis tabelas públicas usam RLS. As funções privilegiadas ficam no schema não exposto `es_private`; as funções públicas são `security invoker`.

`plataforma/config.js` contém apenas a URL e a chave **publishable**, própria para uso público em clientes. Nunca adicionar a `service_role`, senha do banco ou chave secreta no navegador ou neste repositório. Em outro ambiente, substituir a URL e a chave publicável e ajustar a política de segurança de conteúdo em `vercel.json`.

Para ambientes novos, gerar uma migration pelo Supabase CLI com `supabase migration new` e copiar nela a estrutura de `supabase/sql/acompanhamento_v1.sql`; revisar as diferenças do banco antes de aplicar. O arquivo SQL é a referência versionada da implementação e a migration do projeto atual já está registrada no Supabase. Não executar a migração antiga `001_encorpei_saude_schema.sql` nesse fluxo sem uma revisão independente, pois ela pertence ao protótipo anterior.

## Liberar um profissional para testes controlados

O profissional precisa criar a própria conta, preencher o nome e solicitar acesso. Uma pessoa responsável deve conferir identidade, conselho, registro e especialidade e atualizar o status somente no ambiente administrativo autorizado. Não existe autoaprovação e não há painel administrativo implementado. Não habilitar usuários reais até completar os bloqueios abaixo. Não divulgar comandos administrativos nem credenciais em telas públicas.

## Testes

```bash
node --check plataforma/platform.js
node --test tests/*.test.js
```

`tests/db_security.sql` contém testes transacionais com identidades fictícias. Deve ser executado em uma transação que termine em `ROLLBACK`, em um projeto de teste com a estrutura já aplicada. Ele cobre bloqueio sem MFA, separação entre pacientes inclusive para edição e exclusão, restrição de categorias por profissão, aceite único, renovação e revogação de compartilhamento. Os testes JavaScript também verificam a limpeza da sessão e a proteção contra respostas atrasadas entre contas. Não constituem pentest nem substituem revisão independente.

## Bloqueios antes de pacientes reais

1. Revisar e testar toda a superfície do banco e dos endpoints com contas separadas, inclusive permissões de storage quando ele for adicionado; fazer revisão independente de segurança.
2. Testar autenticação, confirmação de e-mail, recuperação, segundo fator, sessão, convite e revogação no site publicado; definir atendimento e recuperação de acesso.
3. Definir e verificar responsável clínico, uso pretendido, termos, privacidade, política de retenção, direitos dos titulares e processo de aprovação de profissionais.
4. Configurar e testar backup, restauração, monitoramento, resposta a incidentes e procedimentos administrativos. O histórico de eventos de vínculo não é uma auditoria completa de leitura.
5. Revisar a confiabilidade de equipamentos, origem dos dados e eventuais exigências da Anvisa antes de oferecer monitoramento ou funções clínicas.
6. Não oferecer telemedicina, alertas de emergência, ECG, interpretação de exame ou IA clínica até sua implementação e validação específicas.

O [plano executor](docs/PLANO-EXECUTOR.md) detalha a próxima sequência de entregas e dependências. O arquivo `docs/PLANO-MESTRE.md` é histórico e contém simulações e hipóteses que não devem ser apresentadas como funções prontas.
