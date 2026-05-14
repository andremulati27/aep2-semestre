# Portal do Cidadao - Gestao Tecnica

## 1. Visao Geral do Projeto

O Portal do Cidadao e um sistema para solicitacoes de servicos publicos. Cidadaos poderao abrir solicitacoes, acompanhar status, visualizar historico, editar perfil e receber atualizacoes. Administradores poderao gerenciar solicitacoes, atualizar status, visualizar dashboards e gerenciar usuarios. Visitantes poderao acessar a experiencia publica basica sem criacao formal de conta.

Stack utilizada:
- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Graficos: Recharts
- Backend: Spring Boot, Java 21, Maven, Spring Web, Spring Data JPA, Spring Security, Lombok, Validation
- Banco de dados: H2 local inicialmente
- IDE alvo: VS Code

Arquitetura:
- Monorepo com modulos `frontend` e `backend`
- Frontend SPA organizado por paginas, componentes, servicos, hooks e rotas
- Backend REST em camadas: controller, service, repository, dto, entity, exception e config
- Banco H2 em memoria para desenvolvimento local
- Fluxos de autenticacao preparados em `/api/auth`
- Dashboard inicial preparado com dados mockados e arquitetura futura de integracao

## 2. Checklist Geral do Projeto

Frontend:
- [x] Estrutura inicial React + Vite
- [x] Bootstrap 5 configurado
- [x] React Router configurado
- [x] Axios configurado em service base
- [x] ESLint configurado
- [x] Prettier configurado
- [x] Alias `@` configurado
- [x] Estrutura base de paginas
- [/] Fluxos de autenticacao
- [x] Tela completa de cadastro
- [x] Card visual moderno para auth
- [x] Validacoes frontend de cadastro
- [x] Mascaras de CPF e telefone
- [x] Fluxo de entrada anonima
- [x] Login visual minimalista
- [x] Redirecionamento raiz para `/login`
- [x] Protecao inicial de rota para `/dashboard`
- [x] Dashboard provisório de solicitacoes
- [x] Cards metricos e grafico de barras
- [ ] Login completo com JWT
- [/] Dashboard
- [ ] Telas de solicitacoes

Backend:
- [x] Estrutura inicial Spring Boot
- [x] Maven configurado
- [x] Java 21 definido
- [x] Spring Web configurado
- [x] Spring Data JPA configurado
- [x] Spring Security configurado
- [x] Lombok configurado
- [x] Validation configurado
- [x] Arquitetura de pacotes criada
- [x] CORS inicial configurado
- [x] Tratamento global de erros inicial
- [x] Entidade `UserEntity` criada
- [x] Persistencia de CPF, telefone, nascimento, aceite e notificacoes
- [x] BCrypt configurado
- [x] Endpoints auth iniciais
- [x] Role `VISITOR`
- [x] Persistencia de `active` e `lastLogin`
- [x] Registro de acessos em H2
- [x] Endpoint `/api/auth/anonymous`
- [/] Modulo requests inicial
- [ ] Autenticacao JWT
- [ ] Regras de negocio de solicitacoes

Banco de dados:
- [x] H2 configurado
- [x] Console H2 habilitado
- [x] Credenciais locais documentadas
- [/] Modelo fisico inicial de usuario e solicitacao
- [ ] Modelo fisico definitivo
- [ ] Migrations

Autenticacao:
- [x] Login basico
- [x] Cadastro
- [ ] JWT
- [x] Perfis de acesso iniciais
- [x] Acesso visitante
- [/] Protecao de rotas autenticadas

Infraestrutura:
- [x] Monorepo organizado
- [x] `.gitignore` configurado
- [x] Git Flow inicial em `develop`
- [x] Branch `feature/authentication` criada
- [x] Branch `feature/auth-module` criada
- [ ] Pipeline CI
- [ ] Docker

Documentacao:
- [x] `agents.md` criado
- [x] `README.md` criado
- [x] Padroes iniciais documentados
- [x] Fluxo de cadastro documentado
- [x] Fluxo visitante documentado
- [x] Estrutura de usuario documentada
- [x] Auth Module documentado
- [x] Dashboard Module documentado
- [x] Navigation Flow documentado
- [x] Route Structure documentado
- [ ] Documentacao OpenAPI da API

## 3. Funcionalidades

Implementadas:
- Infraestrutura inicial do monorepo
- Configuracao base do frontend
- Configuracao base do backend
- Configuracao inicial do H2
- Configuracao inicial de CORS
- Tratamento global inicial de erros no backend
- Service Axios base no frontend
- Cadastro completo de usuario com validacoes
- Persistencia de usuario no H2
- Verificacao de duplicidade de email e CPF
- Criptografia de senha com BCrypt
- Login basico por email e senha
- Registro de `lastLogin` e historico de acessos
- Entrada anonima com role `VISITOR`
- Tela `/cadastro` com card institucional, loading e feedback de erro
- Tela `/login` minimalista com botoes `Entrar`, `Criar Conta` e `Entrar Anonimamente`
- Redirecionamento automatico de `/` para `/login`
- Dashboard inicial em `/dashboard`
- Cards metricos mockados
- Grafico de barras por status com Recharts
- Lista provisoria de solicitacoes com progresso
- Estrutura inicial de entidade e repository para solicitacoes

Em desenvolvimento:
- Evolucao do login para JWT
- Protecao de rotas e autorizacao por perfil
- Contrato REST real de solicitacoes
- Integracao do dashboard com API

Pendentes:
- JWT
- Criacao de solicitacoes
- Listagem de solicitacoes
- Detalhamento de solicitacoes
- Atualizacao de status
- Anexos
- Dashboard de metricas
- Gestao de usuarios
- Gestao de categorias
- Gestao de status

## 4. Fluxo de Cadastro

Tela:
- Rota frontend: `/cadastro`
- Componentes: `AuthCard` e `RegisterForm`
- Organizacao: `frontend/src/components/auth`, `frontend/src/pages/auth`, `frontend/src/hooks/auth`, `frontend/src/services/auth`
- Tema visual: cinza escuro, cinza claro e branco, com card centralizado e responsivo

Campos obrigatorios:
- `fullName`: nome completo
- `email`: email valido
- `cpf`: CPF valido com mascara no frontend e validacao no backend
- `phone`: telefone com DDD
- `birthDate`: data de nascimento passada
- `password`: senha minima de 8 caracteres
- `confirmPassword`: confirmacao obrigatoria
- `acceptedTerms`: aceite obrigatorio dos termos

Campo opcional:
- `notificationsEnabled`: aceite para notificacoes

Fluxo esperado:
1. Usuario acessa `/cadastro`.
2. Frontend aplica mascaras e validacoes locais.
3. Frontend envia `POST /api/auth/register`.
4. Backend valida DTO, CPF, senha, duplicidade de email e duplicidade de CPF.
5. Backend persiste `UserEntity` no H2 com senha criptografada via BCrypt.
6. API retorna `ApiResponse<AuthResponse>`.
7. Frontend redireciona para `/login` com mensagem de sucesso.

## 5. Fluxo Visitante

Botao:
- Texto: `Entrar Anonimamente`
- Local: `/login`
- Endpoint: `POST /api/auth/visitor`

Regras:
- Cria usuario temporario com role `VISITOR`.
- Possui sessao temporaria representada pelo retorno `AuthResponse`.
- Pode navegar pelo sistema e usar funcionalidades publicas.
- Pode futuramente abrir solicitacoes publicas quando o modulo de solicitacoes existir.
- Nao possui acesso administrativo.
- Nao pode gerenciar usuarios, categorias, status, dashboards administrativos ou dados sensiveis.

Preparacao futura:
- Conversao visitante para usuario real.
- Vinculo opcional de solicitacoes anonimas a uma conta criada depois.
- Upgrade de conta preservando historico permitido.

## 6. Estrutura de Usuario

Entidade:
- Classe: `UserEntity`
- Tabela: `users`
- Repository: `UserRepository`

Campos persistidos:
- `id`
- `fullName`
- `email`
- `cpf`
- `phone`
- `birthDate`
- `passwordHash`
- `role`
- `notificationsEnabled`
- `acceptedTerms`
- `temporary`
- `createdAt`

Constraints e regras:
- `email` unico por `uk_users_email`
- `cpf` unico por `uk_users_cpf`
- Campos principais `nullable=false`
- `passwordHash` nunca retorna ao frontend
- Role persistida como string

Roles:
- `ADMIN`: acesso administrativo futuro, dashboards, gestao de usuarios e atualizacao de status.
- `CITIZEN`: acesso de cidadao autenticado, abertura e acompanhamento de solicitacoes.
- `VISITOR`: acesso publico limitado, sem privilegios administrativos e sem operacoes sensiveis.

## 7. Endpoints Auth

Base path: `/api/auth`

Endpoints:
- `POST /api/auth/register`: cria conta real de cidadao.
- `POST /api/auth/login`: valida credenciais, atualiza `lastLogin`, registra acesso e retorna `AuthResponse`; fluxo ainda sera evoluido para JWT.
- `POST /api/auth/anonymous`: cria sessao temporaria de visitante com role `VISITOR`.
- `POST /api/auth/visitor`: alias mantido por compatibilidade com o fluxo anterior.

Formato de resposta:
- Envelope padrao `ApiResponse<T>` com `success`, `message` e `data`.
- Erros de validacao retornam `success=false` com mensagens objetivas.
- Erros de negocio usam `BusinessException`.

## 8. Auth Module

Frontend:
- Login em `/login` com layout minimalista, fundo solido, card centralizado, sombras suaves e texto institucional discreto.
- Cadastro em `/cadastro` mantem formulario completo e reaproveita `AuthCard`.
- Armazenamento local temporario centralizado em `frontend/src/services/auth/authStorage.js`.
- Servico auth centralizado em `frontend/src/services/auth/authService.js`.

Backend:
- `UserEntity` persiste `active` e `lastLogin`.
- `AuthAccessEntity` registra acessos em `auth_accesses`.
- Login atualiza `lastLogin`, valida usuario ativo e registra acesso do tipo `LOGIN`.
- Login anonimo persiste visitante temporario, role `VISITOR`, `lastLogin` e acesso do tipo `ANONYMOUS`.
- Senhas continuam criptografadas com BCrypt.

Preparacao para JWT:
- `AuthResponse` ainda retorna token temporario.
- Proxima etapa deve substituir token UUID por JWT assinado.
- `ProtectedRoute` deve validar expiracao quando JWT existir.

## 9. Dashboard Module

Rota:
- `/dashboard`

Objetivo:
- Exibir visao provisoria de solicitacoes com estilo institucional, escuro e limpo.

Componentes:
- `DashboardLayout`
- `MetricCard`
- `RequestsStatusBarChart`
- `RequestList`
- `DashboardPage`

Dados:
- Dados mockados em `frontend/src/services/dashboard/dashboardService.js`.
- Preparado para futura troca por chamadas HTTP reais.

Metricas:
- Total de Solicitacoes
- Solicitacoes Concluidas
- Solicitacoes Pendentes
- Em Analise

Grafico:
- Biblioteca: Recharts
- Tipo: barras
- Dados: solicitacoes por status

Solicitacoes:
- Lista provisoria com titulo, status, data, categoria e progresso.
- Preparada para filtros, busca, paginacao e integracao com API.

## 10. Navigation Flow

Fluxo publico:
1. Usuario acessa `/`.
2. React Router redireciona para `/login`.
3. Usuario pode entrar com credenciais, criar conta ou entrar anonimamente.
4. Login e acesso anonimo gravam sessao temporaria no `localStorage`.
5. Usuario autenticado ou visitante e redirecionado para `/dashboard`.

Protecao inicial:
- `ProtectedRoute` bloqueia `/dashboard` quando nao ha token local.
- Esta protecao e provisoria ate JWT real.

Fallback:
- Rotas inexistentes continuam indo para `NotFoundPage`.

## 11. Route Structure

Rotas frontend:
- `/`: redireciona para `/login`
- `/login`: tela de login e acesso anonimo
- `/cadastro`: tela de cadastro
- `/dashboard`: dashboard inicial protegido
- `/home`: pagina inicial antiga preservada
- `*`: pagina 404

## 12. Historico Tecnico

2026-05-14:
- Criada estrutura inicial do monorepo.
- Criado modulo `frontend` com Vite, React, React Router, Axios e Bootstrap.
- Criadas configuracoes de ESLint, Prettier e alias `@` no frontend.
- Criado modulo `backend` com Spring Boot, Maven e Java 21.
- Adicionadas dependencias Spring Web, Spring Data JPA, Spring Security, Lombok, Validation e H2.
- Configurado H2 em memoria e console local.
- Criada configuracao inicial de CORS para `http://localhost:5173`.
- Criado handler global inicial de excecoes.
- Criada documentacao inicial em `README.md`.
- Criado `.gitignore` para evitar commits de `node_modules`, `dist`, `target`, logs e arquivos locais sensiveis.
- Gerado `frontend/package-lock.json` com `npm install`.
- Validado frontend com `npm run lint`.
- Validado build de producao do frontend com `npm run build`.
- Decisao arquitetural: manter frontend e backend separados em monorepo, com comunicacao REST via `/api`.
- Criada branch `feature/authentication` a partir de `develop`.
- Criada `UserEntity` com CPF, telefone, data de nascimento, aceite de termos e notificacoes.
- Criado `UserRole` com `CITIZEN`, `ADMIN` e `VISITOR`.
- Criados DTOs `RegisterRequest`, `LoginRequest` e `AuthResponse`.
- Criados endpoints `/api/auth/register`, `/api/auth/login` e `/api/auth/visitor`.
- Configurado `BCryptPasswordEncoder`.
- Criado fluxo visitante com usuario temporario e role `VISITOR`.
- Criada tela `/cadastro` com formulario completo, mascaras, loading e feedback visual.
- Criada tela `/login` com login basico e acao `Entrar Anonimamente`.
- Validado frontend com `npm run lint`.
- Validado build de producao do frontend com `npm run build`.
- Revalidado frontend com `npm run lint` apos ativacao do login.
- Revalidado build de producao do frontend com `npm run build` apos ativacao do login.
- Tentativa de validacao backend com `mvn test` falhou porque `mvn` nao esta disponivel no PATH local.
- Criada branch `feature/auth-module` a partir de `feature/authentication`.
- Refinada tela de login com fundo solido, card simples e texto institucional.
- Adicionado `active` e `lastLogin` em `UserEntity`.
- Criada entidade `AuthAccessEntity` para registro de acessos.
- Criado endpoint `/api/auth/anonymous`, mantendo `/api/auth/visitor` como alias.
- Adicionado redirecionamento de `/` para `/login`.
- Criada protecao inicial para `/dashboard`.
- Adicionado Recharts ao frontend.
- Criado dashboard provisório `/dashboard` com cards, grafico de barras e lista mockada.
- Preparada estrutura inicial do modulo `requests` no backend.
- Validado frontend com `npm run lint`.
- Validado build de producao do frontend com `npm run build`; houve aviso de chunk maior que 500 kB apos adicionar Recharts.
- Nova tentativa de validacao backend com `mvn test` falhou porque `mvn` segue indisponivel no PATH local.

## 13. Estrutura Atual do Projeto

```text
portal-do-cidadao/
|-- backend/
|   |-- pom.xml
|   `-- src/main/
|       |-- java/br/com/portaldocidadao/
|       |   |-- config/
|       |   |-- controller/
|       |   |-- dto/
|       |   |   `-- auth/
|       |   |-- entity/
|       |   |-- exception/
|       |   |-- repository/
|       |   |-- service/
|       |   `-- PortalDoCidadaoApplication.java
|       `-- resources/application.yml
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |   `-- auth/
|   |   |   `-- dashboard/
|   |   |-- charts/
|   |   |-- hooks/
|   |   |   `-- auth/
|   |   |-- layouts/
|   |   |-- pages/
|   |   |   `-- auth/
|   |   |   `-- dashboard/
|   |   |-- routes/
|   |   |-- services/
|   |   |   `-- auth/
|   |   |   `-- dashboard/
|   |   `-- styles/
|   |-- index.html
|   `-- package.json
|-- agents.md
`-- README.md
```

Responsabilidades:
- `backend/config`: configuracoes transversais de CORS, security e infraestrutura
- `backend/controller`: endpoints REST
- `backend/dto`: contratos de entrada e saida da API
- `backend/dto/auth`: contratos do modulo de autenticacao
- `backend/dto/request`: contratos iniciais do modulo de solicitacoes
- `backend/entity`: entidades JPA
- `backend/exception`: tratamento de erros
- `backend/repository`: acesso a dados
- `backend/service`: regras de negocio
- `frontend/components/auth`: componentes reutilizaveis de autenticacao
- `frontend/components/dashboard`: cards e widgets do dashboard
- `frontend/charts`: graficos reutilizaveis
- `frontend/hooks/auth`: hooks de formulario e estado de auth
- `frontend/layouts`: layouts de paginas autenticadas
- `frontend/pages/auth`: paginas roteadas de auth
- `frontend/pages/dashboard`: paginas roteadas do dashboard
- `frontend/routes`: configuracao de rotas
- `frontend/services/auth`: chamadas HTTP do modulo auth
- `frontend/services/dashboard`: dados mockados e futura integracao dashboard
- `frontend/styles`: estilos globais

## 14. Padroes do Projeto

Convencoes de codigo:
- Frontend em JavaScript com componentes funcionais React
- Backend em Java 21 com pacotes por responsabilidade
- Nomes claros em ingles para codigo e em portugues para textos de produto quando aplicavel
- Evitar logica de negocio em controllers e componentes de pagina

Padrao de commits:
- Conventional Commits obrigatorio
- Exemplos: `feat(auth): create JWT authentication`, `docs(project): update agents.md`, `chore(config): configure prettier`

Organizacao de componentes:
- Componentes reutilizaveis em `frontend/src/components`
- Componentes de autenticacao em `frontend/src/components/auth`
- Componentes de dashboard em `frontend/src/components/dashboard`
- Graficos em `frontend/src/charts`
- Layouts compartilhados em `frontend/src/layouts`
- Paginas em `frontend/src/pages`
- Paginas de autenticacao em `frontend/src/pages/auth`
- Rotas centralizadas em `frontend/src/routes/AppRoutes.jsx`
- Services HTTP em `frontend/src/services`
- Services de autenticacao em `frontend/src/services/auth`
- Services de dashboard em `frontend/src/services/dashboard`

Padrao REST:
- Base path da API: `/api`
- Recursos no plural quando houver dominio definido
- Auth centralizado em `/api/auth`
- Solicitacoes futuras centralizadas em `/api/requests`
- Verbos HTTP conforme acao: GET, POST, PUT/PATCH e DELETE
- Responses JSON padronizadas

Padrao DTO:
- DTOs separados das entidades
- Requests e responses devem ser explicitos por caso de uso
- Validacoes com Bean Validation no backend

Padrao de responses:
- Usar envelope `ApiResponse<T>` com `success`, `message` e `data`
- Erros devem retornar `success=false` e mensagem objetiva

Tratamento de erros:
- Backend centraliza excecoes em `GlobalExceptionHandler`
- Frontend centraliza cliente HTTP em `services/api.js`
- Erros de API devem ser tratados de forma global antes de regras especificas por tela

## 15. Ambiente e Configuracao

Como iniciar frontend:
```bash
cd frontend
npm install
npm run dev
```

Como iniciar backend:
```bash
cd backend
mvn spring-boot:run
```

Portas utilizadas:
- Frontend: `5173`
- Backend: `8080`
- H2 Console: `8080/h2-console`

Variaveis de ambiente:
- Frontend: `VITE_API_BASE_URL=http://localhost:8080/api`

Banco de dados:
- Tipo: H2 em memoria
- JDBC URL: `jdbc:h2:mem:portalcidadao`
- Usuario: `sa`
- Senha: vazia

Credenciais locais:
- Ainda nao ha usuarios administrativos da aplicacao criados.
- H2 usa usuario `sa` sem senha em ambiente local.
- Usuarios reais podem ser criados por `/cadastro`.
- Visitantes temporarios podem ser criados por `/login` usando `Entrar Anonimamente`.

## 16. Proximos Passos

Dashboard:
- Criar endpoint real para resumo de solicitacoes.
- Substituir mocks por Axios em `dashboardService`.
- Adicionar filtros, busca e paginacao.
- Avaliar code splitting para reduzir aviso de chunk do Recharts.

Auth:
- Implementar JWT real e expiracao.
- Trocar token UUID temporario por token assinado.
- Criar refresh/renovacao de sessao se necessario.
- Proteger backend por roles.
- Criar logout e limpeza de sessao no frontend.

Backend:
- Instalar Java 21 e Maven ou adicionar Maven Wrapper ao repo.
- Rodar `mvn test` e `mvn spring-boot:run`.
- Criar testes de `AuthService`.
- Evoluir modulo `requests` com controllers e regras reais.

Riscos tecnicos:
- Backend ainda nao foi compilado localmente por ausencia de Maven no PATH.
- Protecao frontend atual usa token temporario no `localStorage`, suficiente apenas para prototipo.
- Bundle frontend passou a emitir aviso de tamanho apos Recharts.

## 17. Controle de Branches

Branch atual:
- `feature/auth-module` durante o refinamento de auth e dashboard inicial.

Branch alvo:
- `develop`

Features em andamento:
- `feature/authentication`: cadastro completo, persistencia de usuario e visitante anonimo.
- `feature/auth-module`: refinamento visual do login, persistencia de acessos, dashboard inicial e estrutura requests.

Merges realizados:
- Nenhum merge funcional realizado ate esta atualizacao documental. Merge para `develop` deve ocorrer apos validacao local estavel.

Status da develop:
- Branch de desenvolvimento criada e usada para a configuracao inicial.

Status da main:
- Branch criada a partir do commit inicial de infraestrutura. Esta atras da `develop` ate a proxima homologacao.

Releases realizadas:
- Nenhuma release realizada.

## 18. Historico de Commits

Observacao: esta secao registra commits ate a ultima atualizacao documental concluida. O commit que altera esta propria secao pode aparecer apenas na proxima manutencao do `agents.md`.

- `9d7e889` - `chore(project): scaffold portal infrastructure` - 2026-05-14 - Codex
- `758d2f5` - `docs(project): document initial governance` - 2026-05-14 - Codex
- `cfccdb3` - `docs(project): update technical history` - 2026-05-14 - Codex
- `91b9933` - `docs(project): clarify commit tracking` - 2026-05-14 - Codex
- `fe50678` - `initial commit` - 2026-05-14 - Codex
- `35e6041` - `feat(user): add cpf and phone persistence` - 2026-05-14 - Codex
- `21d5607` - `feat(visitor): implement anonymous access flow` - 2026-05-14 - Codex
- `2c6ed51` - `feat(frontend): add auth cards and validations` - 2026-05-14 - Codex
- `0d386a2` - `docs(project): update agents.md auth flow` - 2026-05-14 - Codex
- `a8848a1` - `feat(auth): create complete registration form` - 2026-05-14 - Codex
- `a7f2fa1` - `docs(project): update agents.md auth flow` - 2026-05-14 - Codex
- `529765b` - `feat(auth): persist login access on h2` - 2026-05-14 - Codex
- `8fd2a28` - `feat(requests): prepare service request module` - 2026-05-14 - Codex
- `ef52729` - `feat(auth): refine login interface` - 2026-05-14 - Codex
- `55c8e8b` - `feat(routes): configure root redirect to login` - 2026-05-14 - Codex
- `de1ef2d` - `feat(dashboard): create provisional requests dashboard` - 2026-05-14 - Codex
