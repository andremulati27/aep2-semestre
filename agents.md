# Portal do Cidadao - Gestao Tecnica

## 1. Visao Geral do Projeto

O Portal do Cidadao e um sistema para solicitacoes de servicos publicos. Cidadaos podem criar solicitacoes, acompanhar status, visualizar historico, editar perfil, ajustar configuracoes e avaliar atendimentos. Visitantes podem acessar a experiencia publica basica sem criacao formal de conta. Administradores continuam previstos para gestao futura de usuarios, categorias, status e dashboards administrativos.

Stack utilizada:
- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Graficos e icones: Recharts, Lucide React
- Backend: Spring Boot, Java 21, Maven, Spring Web, Spring Data JPA, Spring Security, Lombok, Validation
- Banco de dados: H2 em memoria para desenvolvimento local
- IDE alvo: VS Code

Arquitetura:
- Monorepo com modulos `frontend` e `backend`
- Frontend SPA organizado por paginas, componentes, servicos, hooks, rotas, layouts e estilos
- Backend REST em camadas: controller, service, repository, dto, entity, exception e config
- Banco H2 com entidades persistentes para usuarios, acessos, solicitacoes e avaliacoes
- Fluxos de autenticacao preparados em `/api/auth`
- Modulo principal atual: `Minhas Solicitacoes`
- Camada visual SaaS com tema reutilizavel, sidebar simplificada, cards compactos e identidade propria

## 2. Checklist Geral do Projeto

Frontend:
- [x] Estrutura inicial React + Vite
- [x] Bootstrap 5 configurado
- [x] React Router configurado
- [x] Axios configurado em service base
- [x] Interceptor Axios com `X-User-Id` provisoria
- [x] ESLint configurado
- [x] Prettier configurado
- [x] Alias `@` configurado
- [x] Fluxos de autenticacao basicos
- [x] Tela completa de cadastro
- [x] Login visual minimalista
- [x] Fluxo de entrada anonima
- [x] Modo demonstracao no login
- [x] Fallback demo por credenciais `admin@.com` / `1234`
- [x] Redirecionamento raiz para `/login`
- [x] Redirecionamento legado de `/dashboard` para `/minhas-solicitacoes`
- [x] Protecao inicial de rotas autenticadas
- [x] Modulo `Minhas Solicitacoes`
- [x] Rota `/minhas-solicitacoes`
- [x] Rota `/criar-solicitacao`
- [x] Rota `/configuracoes`
- [x] Rota `/perfil`
- [x] Sidebar simplificada
- [x] Cards metricos com icones por status
- [x] Filtro compacto por status, prioridade e categoria
- [x] Bar Chart mantido e refinado
- [x] Pie/widget placeholder removido
- [x] Historico de solicitacoes abaixo do grafico
- [x] Card de avaliacao com estrelas
- [x] Services de requests, ratings e profile
- [x] Fonte Inter Tight aplicada globalmente
- [x] Logo SVG minimalista criada
- [x] Tokens de tema em CSS
- [x] Login sem scroll em desktop/notebook
- [x] Cadastro compactado com grid responsivo
- [ ] Login completo com JWT
- [ ] Mobile com sidebar recolhivel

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
- [x] Request Module funcional
- [x] Rating Module funcional
- [x] Profile Module funcional
- [x] Configuracoes de usuario persistidas em campos do usuario
- [x] Relacionamento usuario-solicitacoes
- [x] Relacionamento usuario-avaliacoes-solicitacoes
- [x] Historico persistente via `service_requests`
- [ ] Autenticacao JWT
- [ ] Autorizacao real por roles no backend
- [ ] Regras administrativas de status

Banco de dados:
- [x] H2 configurado
- [x] Console H2 habilitado
- [x] Credenciais locais documentadas
- [x] Modelo fisico inicial de usuario, acesso, solicitacao e avaliacao
- [x] Relacionamentos JPA entre usuarios, solicitacoes e avaliacoes
- [ ] Modelo fisico definitivo
- [ ] Migrations

Documentacao:
- [x] `agents.md` criado e sincronizado
- [x] `README.md` criado
- [x] Fluxos de cadastro, visitante e demo documentados
- [x] Auth Module documentado
- [x] Request Module documentado
- [x] Rating Module documentado
- [x] Profile/Settings documentados
- [x] Sidebar e rotas documentadas
- [ ] Documentacao OpenAPI da API

## 3. Funcionalidades Implementadas

- Infraestrutura inicial do monorepo
- Cadastro completo de usuario com validacoes
- Persistencia de usuario no H2
- Verificacao de duplicidade de email e CPF
- Criptografia de senha com BCrypt
- Login basico por email e senha
- Registro de `lastLogin` e historico de acessos
- Entrada anonima com role `VISITOR`
- Modo demonstracao local
- Modulo principal `Minhas Solicitacoes`
- Criacao persistente de solicitacoes em H2
- Listagem persistente de solicitacoes por usuario
- Resumo persistente para metricas e grafico de barras
- Historico persistente de solicitacoes
- Filtros frontend por status, prioridade e categoria
- Avaliacao persistente de atendimento por solicitacao
- Perfil com leitura e atualizacao de dados basicos
- Configuracoes com persistencia de notificacoes
- Sidebar vertical simplificada para quatro rotas reais
- Remocao do widget/pie placeholder
- Cards com iconografia colorida por status

Em desenvolvimento:
- Evolucao do login para JWT
- Autorizacao real por perfil
- Protecao backend baseada em token assinado
- Paginacao real de historico
- Comentario completo em avaliacoes

Pendentes:
- JWT
- Refresh/renovacao de sessao
- Anexos
- Gestao de usuarios
- Gestao de categorias
- Gestao de status
- Dashboard administrativo separado
- Pipeline CI
- Docker
- OpenAPI

## 4. Auth Module

Rotas frontend:
- `/login`
- `/cadastro`

Endpoints backend:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/anonymous`
- `POST /api/auth/visitor`

Armazenamento local:
- `frontend/src/services/auth/authStorage.js`
- Chave: `portal.auth`

Regras atuais:
- Login real retorna `AuthResponse` com token UUID temporario.
- Login anonimo cria usuario temporario com role `VISITOR`.
- Login demo por botao ou credenciais cria sessao local mockada.
- Apos login real, visitante ou demo, o frontend redireciona para `/minhas-solicitacoes`.
- O interceptor Axios envia `X-User-Id` quando existe `userId` real maior que zero.
- JWT segue pendente.

## 5. Request Module

Objetivo:
- Suportar o modulo principal `Minhas Solicitacoes` com persistencia real em H2.

Backend:
- Entity: `ServiceRequestEntity`
- Enum status: `RequestStatus` com `PENDENTE`, `EM_ANALISE`, `CONCLUIDO`
- Enum prioridade: `RequestPriority` com `BAIXA`, `MEDIA`, `ALTA`
- Controller: `RequestController`
- Service: `ServiceRequestService`
- Repository: `ServiceRequestRepository`
- DTOs em `backend/src/main/java/br/com/portaldocidadao/dto/request`

Campos persistidos:
- `id`
- `user`
- `title`
- `description`
- `category`
- `status`
- `assignedTo`
- `priority`
- `progress`
- `createdAt`
- `updatedAt`

Endpoints:
- `GET /api/requests`: lista solicitacoes do usuario informado em `X-User-Id`
- `GET /api/requests/dashboard`: retorna metricas, dados do Bar Chart e historico
- `POST /api/requests`: cria solicitacao vinculada ao usuario
- `PATCH /api/requests/{requestId}/status`: atualiza status, responsavel e progresso

Frontend:
- Pagina: `frontend/src/pages/requests/MyRequestsPage.jsx`
- Criacao: `frontend/src/pages/requests/CreateRequestPage.jsx`
- Service: `frontend/src/services/requests/requestsService.js`
- Mapper: `frontend/src/services/requests/requestMappers.js`
- Historico visual: `RequestList`
- Grafico: `RequestsStatusBarChart`

## 6. Rating Module

Objetivo:
- Permitir avaliacao de atendimento vinculada a usuario e solicitacao.

Backend:
- Entity: `RatingEntity`
- Controller: `RatingController`
- Service: `RatingService`
- Repository: `RatingRepository`
- DTOs em `backend/src/main/java/br/com/portaldocidadao/dto/rating`

Campos persistidos:
- `id`
- `user`
- `request`
- `score`
- `comment`
- `createdAt`
- `updatedAt`

Regras:
- Nota entre 1 e 5.
- Avaliacao e unica por usuario + solicitacao.
- `comment` existe no backend para evolucao futura.

Endpoints:
- `GET /api/ratings`: lista avaliacoes do usuario
- `POST /api/ratings`: cria ou atualiza avaliacao de uma solicitacao

Frontend:
- Componente: `frontend/src/components/ratings/RatingCard.jsx`
- Service: `frontend/src/services/ratings/ratingService.js`
- UX: selecao de solicitacao e estrelas de 1 a 5.

## 7. Profile e Settings Module

Backend:
- Controller: `UserProfileController`
- Service: `UserProfileService`
- DTOs em `backend/src/main/java/br/com/portaldocidadao/dto/profile`

Endpoints:
- `GET /api/profile`
- `PUT /api/profile`
- `GET /api/settings`
- `PUT /api/settings`

Persistencia:
- Perfil atualiza `fullName`, `phone` e `notificationsEnabled` em `UserEntity`.
- Configuracoes persistem `notificationsEnabled`.
- `preferredLanguage` e `visualDensity` retornam valores preparados para evolucao futura.

Frontend:
- `/perfil`: `ProfilePage`
- `/configuracoes`: `SettingsPage`
- Service: `frontend/src/services/profile/profileService.js`

## 8. Fluxo de Cadastro

Tela:
- Rota frontend: `/cadastro`
- Componentes: `AuthCard` e `RegisterForm`

Campos obrigatorios:
- `fullName`
- `email`
- `cpf`
- `phone`
- `birthDate`
- `password`
- `confirmPassword`
- `acceptedTerms`

Campo opcional:
- `notificationsEnabled`

Fluxo:
1. Usuario acessa `/cadastro`.
2. Frontend aplica mascaras e validacoes locais.
3. Frontend envia `POST /api/auth/register`.
4. Backend valida DTO, CPF, senha e duplicidade.
5. Backend persiste `UserEntity` no H2 com BCrypt.
6. API retorna `ApiResponse<AuthResponse>`.
7. Frontend redireciona para `/login`.

## 9. Fluxo Visitante e Demo

Visitante:
- Botao: `Entrar Anonimamente`
- Endpoint: `POST /api/auth/anonymous`
- Alias legado: `POST /api/auth/visitor`
- Cria usuario temporario real em H2 com role `VISITOR`
- Redireciona para `/minhas-solicitacoes`

Demo:
- Botao: `Entrar em Demonstracao`
- Credenciais: `admin@.com` / `1234`
- Cria sessao local mockada com `userId = 0`
- Nao representa usuario real no H2
- Usa fallback visual quando API exige usuario real
- Redireciona para `/minhas-solicitacoes`

## 10. Estrutura de Usuario

Entidade:
- Classe: `UserEntity`
- Tabela: `users`
- Repository: `UserRepository`

Campos:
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

Roles:
- `ADMIN`: acesso administrativo futuro
- `CITIZEN`: cidadao autenticado
- `VISITOR`: acesso publico limitado

## 11. Minhas Solicitacoes UI

Rota principal:
- `/minhas-solicitacoes`

Composicao:
- `DashboardLayout`
- `Sidebar`
- `DashboardHeader`
- `MetricCard`
- `RequestsStatusBarChart`
- `RequestList`
- `RatingCard`

Cards:
- Total: neutro
- Concluido: fundo verde claro, icone verde escuro
- Em analise: fundo azul claro, icone azul escuro
- Pendentes: fundo amarelo claro, icone amarelo escuro

Filtro:
- Botao compacto `Filtros`
- Dropdown por status, prioridade e categoria
- Removeu o card/campo de busca anterior

Graficos:
- Mantido apenas Bar Chart
- Widget/pie placeholder removido
- Estilo mais compacto, alinhado e responsivo

Historico:
- Card `Historico de Solicitacoes`
- Exibe numero, responsavel, status, categoria, data e andamento
- Preparado para paginacao futura

## 12. Sidebar Navigation

Menu atual:
- Minhas Solicitacoes: `/minhas-solicitacoes`
- Criar Solicitacao: `/criar-solicitacao`
- Configuracoes: `/configuracoes`
- Perfil: `/perfil`

Removidos:
- Dashboard como item principal
- Historico como item separado
- Query strings de navegacao simulada
- Menus duplicados

Experiencia:
- Item ativo por `location.pathname`
- Hover suave
- Icones Lucide React
- Rodape com usuario/sessao

## 13. Route Structure

Rotas frontend:
- `/`: redireciona para `/login`
- `/login`: login real, visitante, demo e fallback demo
- `/cadastro`: cadastro
- `/dashboard`: redirecionamento legado para `/minhas-solicitacoes`
- `/minhas-solicitacoes`: modulo principal protegido
- `/criar-solicitacao`: criacao de solicitacao protegida
- `/configuracoes`: configuracoes protegidas
- `/perfil`: perfil protegido
- `/home`: pagina inicial antiga preservada
- `*`: pagina 404

## 14. Theme System

Arquivos:
- `frontend/src/styles/theme.css`
- `frontend/src/styles/global.css`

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

Direcao visual:
- SaaS institucional, compacto e limpo
- Inspiracao em dashboards operacionais
- Cards sem alterar tamanho/layout principal, com ajuste apenas no background dos icones por status

## 15. Organizacao Atual do Projeto

```text
portal-do-cidadao/
|-- backend/
|   |-- pom.xml
|   `-- src/main/
|       |-- java/br/com/portaldocidadao/
|       |   |-- config/
|       |   |-- controller/
|       |   |-- dto/
|       |   |   |-- auth/
|       |   |   |-- profile/
|       |   |   |-- rating/
|       |   |   `-- request/
|       |   |-- entity/
|       |   |-- exception/
|       |   |-- repository/
|       |   |-- service/
|       |   `-- PortalDoCidadaoApplication.java
|       `-- resources/application.yml
|-- frontend/
|   |-- src/
|   |   |-- charts/
|   |   |-- components/
|   |   |   |-- auth/
|   |   |   |-- branding/
|   |   |   |-- dashboard/
|   |   |   |-- ratings/
|   |   |   `-- sidebar/
|   |   |-- hooks/
|   |   |   `-- auth/
|   |   |-- layouts/
|   |   |-- pages/
|   |   |   |-- auth/
|   |   |   |-- profile/
|   |   |   |-- requests/
|   |   |   `-- settings/
|   |   |-- routes/
|   |   |-- services/
|   |   |   |-- auth/
|   |   |   |-- dashboard/
|   |   |   |-- profile/
|   |   |   |-- ratings/
|   |   |   `-- requests/
|   |   `-- styles/
|   |-- index.html
|   `-- package.json
|-- agents.md
`-- README.md
```

Observacao:
- `frontend/src/services/dashboard/dashboardService.js` permanece apenas como fallback visual para a sessao demo local ou indisponibilidade temporaria da API.

## 16. Padroes do Projeto

Codigo:
- Frontend em JavaScript com componentes funcionais React
- Backend em Java 21 com pacotes por responsabilidade
- Nomes claros em ingles para codigo e portugues para textos de produto
- DTOs separados das entidades
- Controllers sem regra de negocio pesada
- Services concentrando regras de negocio

REST:
- Base path da API: `/api`
- Auth: `/api/auth`
- Solicitacoes: `/api/requests`
- Avaliacoes: `/api/ratings`
- Perfil: `/api/profile`
- Configuracoes: `/api/settings`
- Responses com `ApiResponse<T>`

Git:
- Git Flow com branch de feature
- Conventional Commits obrigatorio

## 17. Ambiente e Configuracao

Frontend:
```bash
cd frontend
npm install
npm run dev
```

Backend:
```bash
cd backend
mvn spring-boot:run
```

Portas:
- Frontend: `5173`
- Backend: `8080`
- H2 Console: `8080/h2-console`

Variavel frontend:
- `VITE_API_BASE_URL=http://localhost:8080/api`

H2:
- JDBC URL: `jdbc:h2:mem:portalcidadao`
- Usuario: `sa`
- Senha: vazia

## 18. Revisao Tecnica Realizada em 2026-05-20

Revisado:
- Rotas frontend
- Sidebar
- Modulo antigo de dashboard
- Services mockados
- Estrutura backend de requests
- Persistencia H2
- Integracao API
- Responsividade e densidade visual
- Documentacao `agents.md`

Correcoes:
- `/dashboard` deixou de ser rota principal e virou redirecionamento legado
- Sidebar passou a conter apenas quatro itens reais
- Requests ganharam controller/service/repository/DTOs completos
- Ratings ganharam persistencia real
- Profile/settings ganharam endpoints reais
- Axios passou a enviar `X-User-Id`
- Historico e avaliacao foram adicionados ao modulo principal
- Widget placeholder antigo foi removido
- `agents.md` foi reescrito para refletir o estado real

## 19. Validacoes

Ultima validacao frontend:
- `npm run lint`: passou
- `npm run build`: passou
- Aviso conhecido: chunk maior que 500 kB por dependencias visuais/Recharts

Ultima validacao backend:
- `mvn test`: nao executado porque `mvn` nao esta disponivel no PATH local

Riscos tecnicos:
- Backend ainda nao foi compilado localmente nesta maquina por ausencia de Maven no PATH
- JWT ainda nao existe; `X-User-Id` e uma ponte provisoria para integracao com H2
- Sessao demo local usa `userId = 0` e nao persiste dados no H2
- Permissoes backend de requests/ratings/profile/settings estao liberadas temporariamente ate JWT
- Bundle frontend segue acima de 500 kB apos Recharts

## 20. Proximos Passos

Auth:
- Implementar JWT assinado
- Substituir `X-User-Id` por usuario autenticado derivado do token
- Proteger backend por roles
- Criar logout e expiracao real

Requests:
- Criar detalhamento de solicitacao
- Adicionar paginacao e busca persistente se necessario
- Adicionar anexos
- Criar fluxo administrativo de atribuicao e status

Ratings:
- Adicionar comentario no frontend
- Exibir avaliacao existente por solicitacao
- Criar metricas de satisfacao

UI:
- Criar `components/ui` para Button, Input, Badge e Card
- Evoluir sidebar mobile recolhivel
- Avaliar code splitting de Recharts

Infra:
- Adicionar Maven Wrapper
- Adicionar Pipeline CI
- Adicionar Docker
- Criar documentacao OpenAPI

## 21. Controle de Branches

Branch atual:
- `feature/requests-module`

Branch alvo:
- `develop`

Branches anteriores relevantes:
- `feature/authentication`
- `feature/auth-module`
- `feature/auth-ui-refinement`

Merges realizados:
- Nenhum merge automatico realizado nesta etapa.
- Merge para `develop` deve ocorrer apos validacao backend com Maven disponivel.

## 22. Historico Tecnico

2026-05-14:
- Criada estrutura inicial do monorepo.
- Criado modulo frontend com Vite, React, React Router, Axios e Bootstrap.
- Criado modulo backend com Spring Boot, Maven e Java 21.
- Configurado H2, CORS, Security, DTOs e tratamento global de erros.
- Criados fluxos de cadastro, login basico e visitante.
- Criado dashboard inicial com dados mockados, Recharts, sidebar e tema SaaS.
- Criada identidade visual `PortalLogo`.
- Ajustados login/cadastro/dashboard para densidade visual e responsividade.

2026-05-20:
- Realizada revisao tecnica geral do projeto.
- Criada branch `feature/requests-module`.
- Promovido modulo principal de `Dashboard` para `Minhas Solicitacoes`.
- Simplificada sidebar para quatro rotas reais.
- Criadas rotas `/minhas-solicitacoes`, `/criar-solicitacao`, `/configuracoes` e `/perfil`.
- Criado Request Module persistente.
- Criado Rating Module persistente.
- Criado Profile/Settings Module.
- Criado filtro compacto por status, prioridade e categoria.
- Mantido apenas Bar Chart.
- Criado historico de solicitacoes abaixo do grafico.
- Criado card de avaliacao de atendimento.
- Removido widget placeholder antigo.
- Validado frontend com lint e build.
- Backend nao validado por indisponibilidade de Maven no PATH.

## 23. Historico de Commits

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
- `b48203b` - `feat(requests): create requests module structure` - 2026-05-20 - Codex
- `a16c726` - `feat(rating): create service rating module` - 2026-05-20 - Codex
- `b428216` - `feat(api): implement request persistence` - 2026-05-20 - Codex
- `5750d9a` - `feat(sidebar): simplify navigation menu` - 2026-05-20 - Codex
- `64efc79` - `feat(ui): improve requests dashboard cards` - 2026-05-20 - Codex
- `75047dc` - `refactor(charts): simplify dashboard analytics` - 2026-05-20 - Codex
- `e829be7` - `refactor(project): review and reorganize application structure` - 2026-05-20 - Codex

Observacao:
- O commit que atualiza esta propria documentacao pode aparecer apenas na proxima manutencao do historico.
