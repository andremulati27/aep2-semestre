# Portal do Cidadao - Gestao Tecnica

## 1. Visao Geral do Projeto

O Portal do Cidadao e um sistema para solicitacoes de servicos publicos. Cidadaos poderao abrir solicitacoes, acompanhar status, visualizar historico, editar perfil e receber atualizacoes. Administradores poderao gerenciar solicitacoes, atualizar status, visualizar dashboards e gerenciar usuarios. Visitantes poderao acessar a experiencia publica basica sem criacao formal de conta.

Stack utilizada:
- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Graficos e icones: Recharts, Lucide React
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
- Camada visual SaaS com tema reutilizavel, sidebar e identidade propria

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
- [x] Fonte Inter Tight aplicada globalmente
- [x] Logo SVG minimalista criada
- [x] Sidebar vertical SaaS criada
- [x] Modo demonstracao no login
- [x] Dashboard compactado em estilo SaaS
- [x] Tokens de tema em CSS
- [x] Login sem scroll em desktop/notebook
- [x] Cadastro compactado com grid responsivo
- [x] Fallback demo por credenciais fixas
- [x] Refinamentos responsivos finais de auth/dashboard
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
- Modo `Entrar em Demonstracao` com sessao local mockada
- Fallback demo via credenciais `admin@.com` e `1234`
- Redirecionamento automatico de `/` para `/login`
- Dashboard inicial em `/dashboard`
- Cards metricos mockados
- Grafico de barras por status com Recharts
- Lista provisoria de solicitacoes com progresso
- Sidebar vertical com navegacao SaaS
- Identidade visual SVG do Portal do Cidadao
- Tema global com Inter Tight e tokens CSS
- Login ajustado para 100vh sem scroll em desktop/notebook
- Cadastro compactado com campos em duas colunas quando possivel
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
- Endpoint principal: `POST /api/auth/anonymous`
- Endpoint legado: `POST /api/auth/visitor`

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
- `active`
- `lastLogin`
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
- `Sidebar`
- `PortalLogo`
- `DashboardHeader`
- `MetricCard`
- `RequestsStatusBarChart`
- `RequestList`
- `WidgetPlaceholder`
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

## 10. UI/UX Improvements

Direcao visual:
- Experiencia SaaS moderna, institucional e minimalista.
- Inspiracao em Grafana, Notion, Linear e dashboards operacionais.
- Paleta baseada em cinza escuro, cinza medio, branco e bordas discretas.
- Cards mais compactos, com menor padding e melhor aproveitamento de tela.
- Hover e foco suavizados para sidebar, botoes e inputs.

Tipografia:
- Fonte global: `Inter Tight`, com fallback para `Inter` e fontes do sistema.
- Aplicada em login, dashboard, navbar lateral, formularios, graficos e cards.

Identidade:
- Logo SVG minimalista em `PortalLogo`.
- Favicon SVG embutido em `frontend/index.html`.
- Marca aplicada no login e sidebar.

## 11. SaaS Dashboard Structure

Estrutura:
- Sidebar lateral fixa.
- Conteudo central responsivo.
- Header superior com saudacao e busca visual.
- Grid de cards metricos compactos.
- Area de graficos e widgets.
- Lista de solicitacoes com status, prioridade, categoria, data e andamento.

Organizacao frontend:
- `frontend/src/components/branding`
- `frontend/src/components/sidebar`
- `frontend/src/components/dashboard`
- `frontend/src/charts`
- `frontend/src/layouts`
- `frontend/src/styles/theme.css`

## 12. Sidebar Navigation

Menu principal:
- Dashboard
- Minhas Solicitacoes
- Nova Solicitacao
- Historico

Menu secundario:
- Perfil
- Configuracoes

Experiencia:
- Item ativo destacado.
- Hover suave com deslocamento discreto.
- Icones via Lucide React.
- Rodape com informacao do usuario/sessao.
- Estrutura preparada para recolhimento futuro.

## 13. Theme System

Arquivos:
- `frontend/src/styles/theme.css`: tokens de cor, fonte, sombra, raio e largura da sidebar.
- `frontend/src/styles/global.css`: aplicacao dos tokens nos componentes.

Tokens principais:
- `--font-sans`
- `--color-page`
- `--color-surface`
- `--color-border`
- `--color-text`
- `--color-muted`
- `--color-dark`
- `--shadow-soft`
- `--radius-md`
- `--sidebar-width`

## 14. Demo Access

Botao:
- Texto: `Entrar em Demonstracao`
- Local: `/login`

Fluxo por botao:
1. Usuario clica em `Entrar em Demonstracao`.
2. Frontend cria sessao local mockada em `localStorage`.
3. Sessao usa role `VISITOR`, usuario `Admin Demo` e token `demo-local-admin-session`.
4. Usuario e redirecionado para `/dashboard`.

Fluxo por credenciais:
1. Usuario informa email `admin@.com`.
2. Usuario informa senha `1234`.
3. Frontend autentica localmente antes de chamar a API.
4. Backend e ignorado somente para este fallback de demonstracao.
5. Sessao mockada e criada e o usuario segue para `/dashboard`.

Regras:
- Nao remove login real.
- Nao altera endpoints backend.
- Serve apenas para acelerar testes de UI e apresentacao visual.

## 15. UI Refinements

Login:
- Tela ajustada para `height: 100vh`.
- Scroll vertical e horizontal removidos em desktop/notebook.
- Card central compactado com menor padding e inputs menores.
- Sidebar nao aparece nas telas de autenticacao.
- Nota discreta exibe `Acesso de demonstracao disponivel` e `admin@.com / 1234`.

Cadastro:
- Layout compactado com grid proprio `register-grid`.
- Campos usam duas colunas quando ha espaco.
- Inputs, labels, checks e margens foram reduzidos.
- Scroll ainda pode existir em telas menores, mas foi reduzido de forma significativa.

Dashboard:
- Cards metricos tiveram altura e padding reduzidos.
- Grafico, widget placeholder e cards de solicitacao foram compactados.
- Header manteve estrutura SaaS com melhor densidade visual.

## 16. Auth Improvements

Melhorias frontend:
- `AuthCard` recebeu modo visual via prop `mode`.
- `/login` usa `mode="login"` para aplicar comportamento sem scroll.
- `/cadastro` usa `mode="register"` para largura maior e formulario compacto.
- Login real por API permanece preservado.
- Acesso anonimo por endpoint `/api/auth/anonymous` permanece preservado.
- Fallback local `admin@.com` / `1234` foi adicionado antes da chamada API.

## 17. Responsive Adjustments

Regras atuais:
- Login sem scroll em desktop/notebook.
- Em telas pequenas, login pode voltar a permitir overflow vertical para preservar acessibilidade.
- Cadastro usa duas colunas em telas medias/grandes e uma coluna no mobile.
- Dashboard preserva sidebar compacta em notebook e oculta a sidebar em larguras menores.

## 18. Navigation Flow

Fluxo publico:
1. Usuario acessa `/`.
2. React Router redireciona para `/login`.
3. Usuario pode entrar com credenciais reais, usar `admin@.com` / `1234`, criar conta, entrar anonimamente ou usar modo demonstracao.
4. Login e acesso anonimo gravam sessao temporaria no `localStorage`.
5. Usuario autenticado ou visitante e redirecionado para `/dashboard`.

Protecao inicial:
- `ProtectedRoute` bloqueia `/dashboard` quando nao ha token local.
- Esta protecao e provisoria ate JWT real.

Fallback:
- Rotas inexistentes continuam indo para `NotFoundPage`.

## 19. Route Structure

Rotas frontend:
- `/`: redireciona para `/login`
- `/login`: tela de login real, fallback demo, acesso anonimo e modo demonstracao
- `/cadastro`: tela de cadastro
- `/dashboard`: dashboard inicial protegido
- `/home`: pagina inicial antiga preservada
- `*`: pagina 404

## 20. Historico Tecnico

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
- Adicionado Lucide React para iconografia da interface.
- Criado `PortalLogo` com identidade SVG minimalista e favicon SVG.
- Criado `theme.css` com tokens globais de tema.
- Aplicada fonte `Inter Tight` globalmente.
- Adicionado modo `Entrar em Demonstracao` com sessao local mockada.
- Criada sidebar vertical em `components/sidebar`.
- Dashboard reorganizado em estrutura SaaS com sidebar, header, cards compactos, grafico refinado e widget placeholder.
- Lista de solicitacoes recebeu status visual, prioridade e layout mais compacto.
- Validado frontend com `npm run lint`.
- Validado build de producao do frontend com `npm run build`; permanece aviso de chunk maior que 500 kB por dependencias visuais.
- Criada branch `feature/auth-ui-refinement` a partir de `feature/auth-module`.
- Adicionado fallback demo por credenciais fixas `admin@.com` e `1234`.
- Login real por API e acesso anonimo foram preservados.
- Login ajustado para 100vh sem scroll em desktop/notebook.
- Cadastro compactado com `register-grid`, duas colunas e menor espacamento.
- Dashboard recebeu ajustes finais de densidade em cards, graficos, widgets e lista.
- Validado frontend com `npm run lint`.
- Validado build de producao do frontend com `npm run build`; permanece aviso de chunk maior que 500 kB.

## 21. Estrutura Atual do Projeto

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
|   |   |   `-- branding/
|   |   |   `-- dashboard/
|   |   |   `-- sidebar/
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
|   |       |-- global.css
|   |       `-- theme.css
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
- `frontend/components/branding`: identidade visual e logo
- `frontend/components/dashboard`: cards e widgets do dashboard
- `frontend/components/sidebar`: navegacao lateral
- `frontend/charts`: graficos reutilizaveis
- `frontend/hooks/auth`: hooks de formulario e estado de auth
- `frontend/layouts`: layouts de paginas autenticadas
- `frontend/pages/auth`: paginas roteadas de auth
- `frontend/pages/dashboard`: paginas roteadas do dashboard
- `frontend/routes`: configuracao de rotas
- `frontend/services/auth`: chamadas HTTP do modulo auth
- `frontend/services/dashboard`: dados mockados e futura integracao dashboard
- `frontend/styles`: tema, tokens e estilos globais

## 22. Padroes do Projeto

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
- Componentes de marca em `frontend/src/components/branding`
- Componentes de dashboard em `frontend/src/components/dashboard`
- Componentes de sidebar em `frontend/src/components/sidebar`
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

## 23. Ambiente e Configuracao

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
- Usuarios de demonstracao podem acessar `/dashboard` localmente por `Entrar em Demonstracao`.
- Credenciais locais de demonstracao: `admin@.com` / `1234`.

## 24. Proximos Passos

Dashboard:
- Criar endpoint real para resumo de solicitacoes.
- Substituir mocks por Axios em `dashboardService`.
- Adicionar filtros, busca e paginacao.
- Avaliar code splitting para reduzir aviso de chunk do Recharts.
- Tornar itens da sidebar navegaveis para modulos reais.
- Adicionar estados vazios e skeleton loading.

Roadmap UI:
- Criar sistema de componentes `ui/` para Button, Input, Badge e Card.
- Adicionar tema claro/escuro configuravel.
- Evoluir responsividade mobile com sidebar recolhivel.
- Testar visualmente auth/dashboard em resolucoes reais de notebook e tablet.
- Criar telas reais para Nova Solicitacao, Historico, Perfil e Configuracoes.
- Adicionar line chart e pie chart reais quando houver endpoint de metricas.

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
- Importacao da fonte usa Google Fonts; em ambiente offline deve ser avaliado empacotamento local.
- Login demo por credenciais e propositalmente local e temporario.

## 25. Controle de Branches

Branch atual:
- `feature/auth-ui-refinement` durante os ajustes finais de auth UI, scroll e demo login.

Branch alvo:
- `develop`

Features em andamento:
- `feature/authentication`: cadastro completo, persistencia de usuario e visitante anonimo.
- `feature/auth-module`: refinamento visual do login, persistencia de acessos, dashboard inicial e estrutura requests.
- `feature/auth-ui-refinement`: ajustes finais de login/cadastro, fallback demo por credenciais e refinamento responsivo.
- UI SaaS foi mantida em `feature/auth-module` por continuidade do fluxo ativo.

Merges realizados:
- Nenhum merge funcional realizado ate esta atualizacao documental. Merge para `develop` deve ocorrer apos validacao local estavel.

Status da develop:
- Branch de desenvolvimento criada e usada para a configuracao inicial.

Status da main:
- Branch criada a partir do commit inicial de infraestrutura. Esta atras da `develop` ate a proxima homologacao.

Releases realizadas:
- Nenhuma release realizada.

## 26. Historico de Commits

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
- `1603c4b` - `docs(project): update agents.md dashboard structure` - 2026-05-14 - Codex
- `2215631` - `feat(branding): create portal logo identity` - 2026-05-14 - Codex
- `04253e2` - `feat(demo): add demo access login` - 2026-05-14 - Codex
- `9b05f4d` - `feat(sidebar): add vertical navigation menu` - 2026-05-14 - Codex
- `045d42f` - `refactor(dashboard): optimize dashboard cards` - 2026-05-14 - Codex
- `6a9dbab` - `docs(project): update agents.md ui improvements` - 2026-05-14 - Codex
- `5838b37` - `feat(auth): add demo login access` - 2026-05-14 - Codex
- `7864963` - `refactor(ui): remove unnecessary scroll behavior` - 2026-05-14 - Codex
- `df0fd20` - `refactor(register): optimize registration form layout` - 2026-05-14 - Codex
