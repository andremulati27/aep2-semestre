# Portal do Cidadao - Gestao Tecnica

## 1. Visao Geral do Projeto

O Portal do Cidadao e um sistema para solicitacoes de servicos publicos. Cidadaos podem criar solicitacoes, acompanhar status, visualizar historico, editar perfil, ajustar preferencias, alternar tema claro/escuro e avaliar atendimentos. Visitantes podem acessar a experiencia publica basica sem criacao formal de conta. Administradores seguem previstos para gestao futura de usuarios, categorias, status e dashboards administrativos.

Stack utilizada:
- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Graficos e icones: Recharts, Lucide React
- Backend: Spring Boot, Java 21, Maven, Spring Web, Spring Data JPA, Spring Security, Lombok, Validation
- Banco de dados: H2 em memoria para desenvolvimento local
- IDE alvo: VS Code

Arquitetura:
- Monorepo com modulos `frontend` e `backend`
- Frontend SPA organizado por paginas, componentes, servicos, hooks, contexts, rotas, layouts e estilos
- Backend REST em camadas: controller, service, repository, dto, entity, exception e config
- Banco H2 com entidades persistentes para usuarios, acessos, solicitacoes, avaliacoes e preferencias
- Fluxos de autenticacao em `/api/auth`
- Modulo principal atual: `Minhas Solicitacoes`
- Camada visual SaaS com sidebar simplificada, tema real claro/escuro, toast global e carregamento progressivo

## 2. Checklist Geral do Projeto

Frontend:
- [x] Estrutura inicial React + Vite
- [x] Bootstrap 5 configurado
- [x] React Router configurado
- [x] Rotas com lazy loading
- [x] Axios configurado em service base
- [x] Interceptor Axios com `X-User-Id` provisoria
- [x] ESLint configurado
- [x] Prettier configurado
- [x] Alias `@` configurado
- [x] Auth basico, visitante e demo
- [x] Botao `Entrar Anonimamente` com label `Entrando...`, disabled state e animacao discreta
- [x] Toast global reutilizavel
- [x] Toast de sucesso apos login normal, demo e anonimo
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
- [x] Grafico de linha com Recharts
- [x] Bar Chart removido
- [x] Pie/widget placeholder removido
- [x] Historico redesenhado em tabela/card hibrido
- [x] Card de avaliacao com estrelas
- [x] Services de requests, ratings, profile e preferences
- [x] ThemeContext criado
- [x] ToastProvider criado
- [x] PreferencesProvider criado
- [x] Modo escuro funcional
- [x] Persistencia local de sessao respeitando `keepLogged`
- [x] Cache local do dashboard de solicitacoes
- [x] Skeleton loading leve
- [x] Auto refresh preparado por preferencia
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
- [x] BCrypt configurado
- [x] Endpoints auth iniciais
- [x] Role `VISITOR`
- [x] Registro de acessos em H2
- [x] Request Module funcional
- [x] Rating Module funcional
- [x] Profile Module funcional
- [x] User Preferences Module funcional
- [x] Relacionamento usuario-solicitacoes
- [x] Relacionamento usuario-avaliacoes-solicitacoes
- [x] Relacionamento usuario-preferencias
- [x] Historico persistente via `service_requests`
- [x] Preferencias persistidas em `user_preferences`
- [ ] Autenticacao JWT
- [ ] Autorizacao real por roles no backend
- [ ] Regras administrativas de status

Banco de dados:
- [x] H2 configurado
- [x] Console H2 habilitado
- [x] Credenciais locais documentadas
- [x] Modelo fisico inicial de usuario, acesso, solicitacao, avaliacao e preferencia
- [x] Relacionamentos JPA entre usuarios, solicitacoes, avaliacoes e preferencias
- [ ] Modelo fisico definitivo
- [ ] Migrations

Documentacao:
- [x] `agents.md` criado e sincronizado
- [x] `README.md` criado
- [x] Auth Module documentado
- [x] Request Module documentado
- [x] Rating Module documentado
- [x] Profile Module documentado
- [x] User Preferences Module documentado
- [x] Toast Notification System documentado
- [x] Theme System documentado
- [x] Dashboard Enhancements documentado
- [x] Performance Improvements documentado
- [ ] Documentacao OpenAPI da API

## 3. Funcionalidades Implementadas

- Cadastro completo de usuario com validacoes
- Persistencia de usuario no H2
- Verificacao de duplicidade de email e CPF
- Criptografia de senha com BCrypt
- Login basico por email e senha
- Registro de `lastLogin` e historico de acessos
- Entrada anonima com role `VISITOR`
- Modo demonstracao local
- Toast de sucesso apos login
- Modulo principal `Minhas Solicitacoes`
- Criacao persistente de solicitacoes em H2
- Listagem persistente de solicitacoes por usuario
- Resumo persistente para metricas e grafico de linha
- Historico persistente e redesenhado
- Filtros frontend por status, prioridade e categoria
- Avaliacao persistente de atendimento por solicitacao
- Perfil com leitura e atualizacao de dados basicos
- Preferencias reais com switches persistidos em H2
- Modo escuro funcional em toda a aplicacao
- Manter logado com migracao entre `localStorage` e `sessionStorage`
- Cache local do painel para entrada mais rapida
- Lazy loading por rota
- Skeleton loading leve
- Auto atualizacao de solicitacoes quando a preferencia estiver ativa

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
- Service: `frontend/src/services/auth/authStorage.js`
- Chave: `portal.auth`
- `keepLogged = true`: usa `localStorage`
- `keepLogged = false`: usa `sessionStorage`

Regras atuais:
- Login real retorna `AuthResponse` com token UUID temporario.
- Login anonimo cria usuario temporario real com role `VISITOR`.
- Login demo por botao ou credenciais cria sessao local mockada.
- Apos login real, visitante ou demo, o frontend redireciona para `/minhas-solicitacoes`.
- O interceptor Axios envia `X-User-Id` quando existe `userId` real maior que zero.
- JWT segue pendente.

Melhorias UX:
- `Entrar Anonimamente` mostra `Entrando...` durante autenticacao.
- Botao fica desabilitado durante a chamada.
- Toast global exibe `Login realizado com sucesso!` no canto superior direito.

## 5. Toast Notification System

Frontend:
- Context: `frontend/src/contexts/ToastContext.jsx`
- Provider: `ToastProvider`
- Hook: `useToast`

Comportamento:
- Toasts aparecem no canto superior direito.
- Visual pequeno, clean e com sombra do tema.
- Desaparecimento automatico apos aproximadamente 3,2 segundos.
- Preparado para futuros alertas globais, erros e notificacoes.

Uso atual:
- Login normal
- Login demo
- Login anonimo
- Atualizacao de preferencias

## 6. User Preferences Module

Objetivo:
- Persistir preferencias reais do usuario em H2 e refletir imediatamente no frontend.

Backend:
- Entity: `UserPreferenceEntity`
- Controller: `UserPreferenceController`
- Service: `UserPreferenceService`
- Repository: `UserPreferenceRepository`
- DTOs em `backend/src/main/java/br/com/portaldocidadao/dto/preference`

Tabela:
- `user_preferences`

Campos persistidos:
- `id`
- `user`
- `notifications`
- `darkMode`
- `keepLogged`
- `soundsEnabled`
- `emailNotifications`
- `compactMode`
- `showRecentHistory`
- `autoRefresh`
- `createdAt`
- `updatedAt`

Endpoints:
- `GET /api/preferences`
- `PUT /api/preferences`

Regras:
- Preferencias sao criadas automaticamente no primeiro acesso se nao existirem.
- `notifications` sincroniza tambem `UserEntity.notificationsEnabled`.
- `darkMode` aplica tema escuro imediatamente.
- `keepLogged` migra a sessao local entre `localStorage` e `sessionStorage`.
- `compactMode` aplica densidade visual mais compacta.
- `showRecentHistory` controla exibicao do historico no modulo principal.
- `autoRefresh` atualiza solicitacoes a cada 30 segundos.

Frontend:
- Service: `frontend/src/services/preferences/preferencesService.js`
- Context: `frontend/src/contexts/PreferencesContext.jsx`
- Tela: `frontend/src/pages/settings/SettingsPage.jsx`

Switches atuais:
- Receber notificacoes
- Modo escuro
- Manter logado
- Sons do sistema
- Notificacoes por email
- Compactar dashboard
- Exibir historico recente
- Auto atualizar solicitacoes

## 7. Theme System

Arquivos:
- `frontend/src/styles/theme.css`
- `frontend/src/styles/global.css`
- `frontend/src/contexts/ThemeContext.jsx`

Recursos:
- Tema claro padrao
- Tema escuro real com `data-theme="dark"`
- Persistencia local da preferencia visual
- Sincronizacao com `UserPreferenceEntity.darkMode`
- Transicao suave de cores
- Tokens CSS compartilhados para superficies, bordas, texto, sombras e grid do grafico

## 8. Request Module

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
- `GET /api/requests`
- `GET /api/requests/dashboard`
- `POST /api/requests`
- `PATCH /api/requests/{requestId}/status`

Resumo do dashboard:
- Retorna metricas
- Retorna serie temporal de 7 dias para grafico de linha
- Retorna historico de solicitacoes do usuario

## 9. Dashboard Enhancements

Rota principal:
- `/minhas-solicitacoes`

Composicao:
- `DashboardLayout`
- `Sidebar`
- `DashboardHeader`
- `MetricCard`
- `RequestsStatusLineChart`
- `RequestList`
- `RatingCard`

Grafico:
- Bar Chart removido.
- Novo grafico de linha com Recharts.
- Indicadores:
  - amarelo: pendente
  - azul: em andamento
  - verde: concluida
- Tooltip elegante.
- Legenda moderna.
- Responsivo.

Historico:
- `Historico de Solicitacoes` redesenhado como tabela/card hibrido.
- Exibe protocolo, titulo, categoria, avatar/responsavel, status badge, prioridade, data e andamento.
- Hover elegante com elevacao discreta.
- Mobile empilha colunas em cards.

Filtros:
- Botao compacto `Filtros`
- Dropdown por status, prioridade e categoria

Cards:
- Total: neutro
- Concluido: fundo verde claro, icone verde escuro
- Em analise: fundo azul claro, icone azul escuro
- Pendentes: fundo amarelo claro, icone amarelo escuro

## 10. Performance Improvements

Implementado:
- Lazy loading das paginas roteadas em `AppRoutes.jsx`
- `Suspense` com loader leve
- Remocao do `React.StrictMode` local para evitar efeitos duplicados em desenvolvimento
- Cache local de `GET /api/requests/dashboard`
- Renderizacao inicial com cache quando disponivel
- Skeleton loading leve quando nao existe cache
- Carregamento progressivo do dashboard
- Auto refresh opcional por preferencia

Resultado observado no build:
- Bundle principal reduziu para aproximadamente 214,68 kB.
- `MyRequestsPage` ficou em chunk separado com Recharts.
- O aviso antigo de chunk unico acima de 500 kB deixou de ocorrer.

## 11. Rating Module

Backend:
- Entity: `RatingEntity`
- Controller: `RatingController`
- Service: `RatingService`
- Repository: `RatingRepository`
- DTOs em `backend/src/main/java/br/com/portaldocidadao/dto/rating`

Endpoints:
- `GET /api/ratings`
- `POST /api/ratings`

Regras:
- Nota entre 1 e 5.
- Avaliacao unica por usuario + solicitacao.
- `comment` existe no backend para evolucao futura.

Frontend:
- Componente: `frontend/src/components/ratings/RatingCard.jsx`
- Service: `frontend/src/services/ratings/ratingService.js`

## 12. Profile Module

Backend:
- Controller: `UserProfileController`
- Service: `UserProfileService`
- DTOs em `backend/src/main/java/br/com/portaldocidadao/dto/profile`

Endpoints:
- `GET /api/profile`
- `PUT /api/profile`

Persistencia:
- Perfil atualiza `fullName`, `phone` e `notificationsEnabled` em `UserEntity`.

Frontend:
- `/perfil`: `ProfilePage`
- Service: `frontend/src/services/profile/profileService.js`

## 13. Sidebar Navigation

Menu atual:
- Minhas Solicitacoes: `/minhas-solicitacoes`
- Criar Solicitacao: `/criar-solicitacao`
- Configuracoes: `/configuracoes`
- Perfil: `/perfil`

Experiencia:
- Item ativo por `location.pathname`
- Hover suave
- Icones Lucide React
- Rodape com usuario/sessao

## 14. Route Structure

Rotas frontend:
- `/`: redireciona para `/login`
- `/login`: login real, visitante, demo e fallback demo
- `/cadastro`: cadastro
- `/dashboard`: redirecionamento legado para `/minhas-solicitacoes`
- `/minhas-solicitacoes`: modulo principal protegido
- `/criar-solicitacao`: criacao de solicitacao protegida
- `/configuracoes`: preferencias protegidas
- `/perfil`: perfil protegido
- `/home`: pagina inicial antiga preservada
- `*`: pagina 404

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
|       |   |   |-- preference/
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
|   |   |-- contexts/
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
|   |   |   |-- preferences/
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
- Preferencias: `/api/preferences`
- Perfil: `/api/profile`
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
- Frontend, rotas, providers, services e CSS
- Backend, controllers, services, repositories, DTOs e entidades
- Persistencia H2
- Performance de entrada
- Loading inicial
- Responsividade do dashboard
- Documentacao `agents.md`

Correcoes e melhorias:
- Criado User Preferences Module persistente.
- Substituido endpoint antigo `/api/settings` por `/api/preferences`.
- Criados ThemeContext, ToastProvider e PreferencesProvider.
- Adicionado tema escuro real.
- Adicionado toast global.
- Login anonimo melhorado com `Entrando...`.
- Bar Chart substituido por Line Chart.
- Historico redesenhado.
- Lazy loading das rotas.
- Cache local do dashboard.
- Skeleton loading leve.
- `agents.md` sincronizado com o estado real.

## 19. Validacoes

Ultima validacao frontend:
- `npm run lint`: passou
- `npm run build`: passou
- Build gerou chunks separados por rota.
- Bundle principal observado: aproximadamente 214,68 kB gzip 72,66 kB.
- `MyRequestsPage` ficou em chunk separado por conter Recharts.

Ultima validacao backend:
- `mvn test`: nao executado porque `mvn` nao esta disponivel no PATH local

Riscos tecnicos:
- Backend ainda nao foi compilado localmente nesta maquina por ausencia de Maven no PATH.
- JWT ainda nao existe; `X-User-Id` e uma ponte provisoria para integracao com H2.
- Sessao demo local usa `userId = 0` e nao persiste dados no H2.
- Permissoes backend de requests/ratings/preferences/profile estao liberadas temporariamente ate JWT.

## 20. Futuras Melhorias Planejadas

- Notificacoes em tempo real
- WebSocket para atualizacao de solicitacoes
- Upload de anexos
- Dashboard administrativo
- SLA de solicitacoes
- Chat interno entre cidadao e atendimento
- Auditoria de acessos e alteracoes
- OpenAPI
- Maven Wrapper
- Pipeline CI
- Docker
- Paginacao persistente do historico
- Comentarios nas avaliacoes pelo frontend
- Refresh token com JWT

## 21. Controle de Branches

Branch atual:
- `feature/dashboard-enhancements`

Branch base:
- `feature/requests-module`

Branch alvo:
- `develop`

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
- Criada branch `feature/requests-module`.
- Promovido modulo principal de `Dashboard` para `Minhas Solicitacoes`.
- Simplificada sidebar para quatro rotas reais.
- Criado Request Module persistente.
- Criado Rating Module persistente.
- Criado Profile Module.
- Criado filtro compacto por status, prioridade e categoria.
- Criado historico de solicitacoes e card de avaliacao.
- Criada branch `feature/dashboard-enhancements`.
- Criado User Preferences Module.
- Criados ThemeContext, ToastProvider e PreferencesProvider.
- Implementado modo escuro real.
- Implementado toast de sucesso no login.
- Melhorado botao de login anonimo.
- Substituido Bar Chart por Line Chart.
- Redesenhado historico de solicitacoes.
- Otimizado carregamento com lazy loading, cache e skeleton.
- Validado frontend com lint e build.
- Backend nao validado por indisponibilidade de Maven no PATH.

## 23. Historico de Commits

- `b48203b` - `feat(requests): create requests module structure` - 2026-05-20 - Codex
- `a16c726` - `feat(rating): create service rating module` - 2026-05-20 - Codex
- `b428216` - `feat(api): implement request persistence` - 2026-05-20 - Codex
- `5750d9a` - `feat(sidebar): simplify navigation menu` - 2026-05-20 - Codex
- `64efc79` - `feat(ui): improve requests dashboard cards` - 2026-05-20 - Codex
- `75047dc` - `refactor(charts): simplify dashboard analytics` - 2026-05-20 - Codex
- `e829be7` - `refactor(project): review and reorganize application structure` - 2026-05-20 - Codex
- `b844651` - `docs(project): fully synchronize agents.md` - 2026-05-20 - Codex
- `33a55ef` - `feat(settings): create functional user preferences` - 2026-05-20 - Codex
- `edb5f13` - `feat(theme): implement real dark mode` - 2026-05-20 - Codex
- `a20ee00` - `feat(toast): implement global notification system` - 2026-05-20 - Codex
- `4fd039d` - `feat(auth): improve anonymous login feedback` - 2026-05-20 - Codex
- `08a14b6` - `feat(chart): replace bar chart with line chart` - 2026-05-20 - Codex
- `7c4bdef` - `feat(history): redesign request history layout` - 2026-05-20 - Codex
- `efd6369` - `refactor(performance): optimize dashboard loading` - 2026-05-20 - Codex
- `08f650e` - `refactor(ui): improve dashboard responsiveness` - 2026-05-20 - Codex

Observacao:
- O commit que altera esta propria documentacao aparece apenas na proxima manutencao do historico.
