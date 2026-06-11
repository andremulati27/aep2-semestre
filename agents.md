# Portal do Cidadão - Gestão Técnica

## 1. Visão Geral

O Portal do Cidadão é um sistema funcional para solicitações de serviços públicos. A aplicação opera com dados reais via API e H2: cadastro, login, sessão local, logout, solicitações, métricas, gráfico, histórico, anexos, avaliações, perfil, avatar e preferências.

Stack:
- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Gráficos e ícones: Recharts, Lucide React
- Backend: Spring Boot, Java 21, Maven Wrapper, Spring Web, Spring Data JPA, Spring Security, Lombok, Validation
- Banco: H2 em arquivo para desenvolvimento local persistente
- Runtime raiz: `npm run dev` com `concurrently`

Arquitetura:
- Monorepo com `frontend` e `backend`
- Frontend SPA modular com pages, components, services, contexts, routes, layouts e styles
- Backend REST em camadas: controller, service, repository, dto, entity, exception e config
- Responses padronizados com `ApiResponse<T>`
- Persistência real em H2 para usuários, acessos, solicitações, anexos, avaliações e preferências
- Upload local modular em `backend/uploads/requests` e `backend/uploads/avatars`

## 2. Full System Review

Revisado em 2026-06-01:
- Providers, contexts, rotas protegidas, services, dashboard, requests, settings, profile e uploads.
- Controllers, services, repositories, DTOs, exceptions, encoding e configuração H2.
- Console do navegador em fluxo de navegação e sessão inválida.
- Runtime integrado com frontend aguardando backend antes de iniciar o Vite.

Problemas eliminados:
- Tela branca potencial em `Minhas Solicitações` por arrays/preferências indefinidos.
- Cache local corrompido derrubando renderização.
- Sessão local inválida disparando chamadas quebradas.
- Warnings futuros do React Router.
- Warnings de startup do Spring Security, JPA open-in-view e H2 dialect explícito.
- Proxy errors no Vite durante startup do backend.

## 3. System Stabilization

Estabilizado nesta etapa:
- Crash pós-login corrigido com revalidação real de sessão em rotas protegidas.
- Sessões antigas ou inválidas são limpas automaticamente.
- Layout passa a reagir a mudanças de autenticação no storage.
- Axios limpa sessão local em respostas `401` ou `403`.
- Backend responde sessão inválida de forma padronizada.
- Fluxo real validado ponta a ponta com cadastro, login, dashboard, criação de solicitação, upload, preferências e perfil.

Estado atual:
- Sistema roda com frontend e backend por um único comando na raiz.
- H2 sobe junto com o backend Spring Boot.
- APIs reais respondem via backend e via proxy do Vite.
- Textos e responses foram padronizados em UTF-8 com acentos.
- ErrorBoundary global impede tela branca em erro React inesperado.
- Storage seguro recupera automaticamente JSON inválido.
- Console review final não encontrou erros ou warnings críticos.

## 4. Runtime Stabilization

Execução integrada atual:
- Backend inicia com Maven Wrapper.
- Frontend aguarda a porta `8080` com `wait-on` antes de iniciar Vite.
- `concurrently` mantém logs separados.
- `--kill-others-on-fail` encerra o outro processo caso um lado falhe.
- `--debug=false` neutraliza variável de ambiente `DEBUG` da máquina local no Spring Boot.

Comando:
```bash
npm install
npm run dev
```

## 5. Unified Execution

Arquivos:
- `package.json`
- `package-lock.json`
- `backend/mvnw`
- `backend/mvnw.cmd`
- `backend/.mvn/wrapper/maven-wrapper.properties`
- `backend/.mvn/wrapper/maven-wrapper.jar`
- `wait-on` no runtime raiz

Scripts raiz:
```bash
npm install
npm run dev
```

O script `dev` inicia:
- Backend: `cd backend && mvnw.cmd spring-boot:run`
- Frontend: `wait-on tcp:8080 && npm --prefix frontend run dev`

Melhorias:
- Logs separados por processo com `concurrently`.
- `--kill-others-on-fail` evita processos órfãos quando um lado falha.
- Frontend usa proxy `/api` para `http://localhost:8080`, reduzindo risco de CORS no desenvolvimento.

Portas:
- Frontend: `5173`
- Backend: `8080`
- H2 Console: `8080/h2-console`

## 6. Error Boundary System

Arquivos:
- `frontend/src/components/errors/ErrorBoundary.jsx`
- `frontend/src/services/logger/logger.js`

Comportamento:
- Captura erros React globais.
- Renderiza fallback elegante em vez de tela branca.
- Registra detalhes em `console.debug` no desenvolvimento sem gerar erro vermelho tratado.

## 7. Safe Storage And Crash Prevention

Arquivos:
- `frontend/src/services/storage/safeStorage.js`
- `frontend/src/services/auth/authStorage.js`
- `frontend/src/services/requests/requestsService.js`

Melhorias:
- `localStorage` e `sessionStorage` usam try/catch centralizado.
- JSON inválido é removido automaticamente.
- Auth local exige `userId` válido e token UUID.
- Cache do dashboard é normalizado antes de renderizar.
- Preferências são normalizadas contra `defaultPreferences`.

## 8. UTF-8 Standardization

Frontend:
- `index.html` possui `<meta charset="UTF-8" />`.
- Título e textos visíveis corrigidos: Solicitações, Configurações, Usuário, Cidadão, Concluído, Em análise, Avaliação, Preferências.
- Toasts e mensagens de erro corrigidos com acentuação.

Backend:
- `application.yml` força UTF-8 em requests/responses.
- Controllers, services, DTOs e exceptions retornam mensagens acentuadas.
- Validações Bean Validation usam mensagens em português com acentos.

Banco:
- H2 em memória recebe payloads JSON UTF-8 corretamente.

## 9. Real Authentication

Endpoints:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/anonymous`
- `POST /api/auth/visitor`
- `GET /api/auth/session`
- `POST /api/auth/logout`

Fluxo:
1. Cadastro envia request real para o backend.
2. Backend valida CPF, senha, duplicidade, termos e criptografa senha com BCrypt.
3. Login valida email e senha no H2.
4. Backend registra `lastLogin` e acesso.
5. Frontend salva `AuthResponse` em storage conforme preferência `keepLogged`.
6. Rotas protegidas revalidam `/api/auth/session` antes de renderizar a tela.
7. Logout chama API e limpa `localStorage`/`sessionStorage`.

Pendente:
- Substituir token UUID por JWT assinado.
- Derivar usuário autenticado do token, removendo `X-User-Id`.

## 10. Session Management

Frontend:
- `authStorage.js` centraliza leitura, escrita, atualização e limpeza da sessão.
- Mudanças de sessão disparam evento `portal:auth-changed`.
- `DashboardLayout` atualiza sidebar quando a sessão muda.
- `keepLogged=true` usa `localStorage`.
- `keepLogged=false` usa `sessionStorage`.
- `ProtectedRoute` valida token local e usuário no backend antes de liberar a rota.
- Tokens locais fora do formato UUID são descartados sem chamar API.

Backend:
- `/api/auth/session` recarrega sessão por `X-User-Id`.
- `/api/auth/logout` estabiliza contrato REST para encerramento de sessão.
- Header ausente retorna resposta padronizada de sessão inválida.

## 11. Dynamic Dashboard

Rota:
- `/minhas-solicitacoes`

Dados:
- `GET /api/requests/dashboard`
- Métricas calculadas no backend a partir de `service_requests`
- Gráfico de linha com série real de status por dia
- Histórico real do usuário autenticado
- Avaliações reais vinculadas ao usuário e solicitação

Cards:
- Total real
- Pendentes reais
- Concluídas reais
- Em análise reais

Gráfico:
- Título: `Solicitações`
- Recharts
- Linhas:
  - amarelo: pendente
  - azul: em andamento
  - verde: concluída
- Memoização com `React.memo` e `useMemo`
- Animação curta para evitar travamento

Histórico:
- Coluna de responsável removida
- Exibe protocolo, título, categoria, status, prioridade, data, anexos e andamento
- Layout responsivo em tabela/card híbrido
- Renderização segura com arrays padrão para métricas, gráfico, histórico e avaliações.

## 12. Request Improvements

Campos de criação:
- `title`
- `description`
- `category`
- `location`
- `occurrenceType`
- `observations`

Prioridade:
- Não é escolhida manualmente.
- `RequestPriorityService` classifica automaticamente:
  - `ALTA`: vazamento, risco, emergência, urgente, alagamento, buraco, acidente
  - `MEDIA`: iluminação, luz, poste, semáforo, transporte, saúde
  - `BAIXA`: limpeza, entulho, pintura, capina, jardinagem

Endpoints:
- `GET /api/requests`
- `GET /api/requests/dashboard`
- `GET /api/requests/{requestId}`
- `POST /api/requests`
- `PATCH /api/requests/{requestId}/status`
- `GET /api/requests/{requestId}/attachments`
- `POST /api/requests/{requestId}/attachments`

## 13. Upload System

Request Attachment:
- Entity: `RequestAttachmentEntity`
- Repository: `RequestAttachmentRepository`
- DTO: `RequestAttachmentResponse`
- Relacionamentos:
  - anexo -> solicitação
  - anexo -> usuário

Persistido:
- nome do arquivo
- caminho local
- content type
- tamanho
- usuário
- solicitação
- data de criação

Validações:
- arquivo obrigatório
- apenas `image/*`
- limite de 5MB

Frontend:
- Drag and drop no formulário de criação
- Preview local antes do envio
- Upload após criação da solicitação
- Preparado para múltiplos anexos
- Preview de anexo revoga URLs temporárias para evitar vazamento de memória

Avatar:
- Endpoint `POST /api/profile/avatar`
- Persiste `avatarPath` em `UserEntity`
- Visitantes temporários não podem alterar avatar

## 14. Profile Module

Endpoints:
- `GET /api/profile`
- `PUT /api/profile`
- `POST /api/profile/avatar`

Campos:
- nome
- email
- telefone
- CPF retornado para preparo futuro
- avatarPath
- role
- temporary

Regras:
- Usuário real pode editar nome, telefone e notificações.
- Usuário visitante visualiza `Usuário Visitante`.
- Visitante não vê dados pessoais editáveis e não pode enviar avatar.
- Atualização de perfil sincroniza storage local quando nome/email mudam.
- Perfil possui fallback de erro visual e upload de avatar tratado com toast.

## 15. Settings Persistence

Endpoint:
- `GET /api/preferences`
- `PUT /api/preferences`

Entity:
- `UserPreferenceEntity`

Switches:
- Receber notificações
- Modo escuro
- Manter logado
- Sons do sistema
- Notificações por email
- Compactar dashboard
- Exibir histórico recente
- Auto atualizar solicitações

Melhorias:
- Atualização otimista
- Rollback visual se API falhar
- Loading individual por switch
- Toast de sucesso/erro
- `notifications` sincroniza `UserEntity.notificationsEnabled`
- Switches usam preferências normalizadas e `aria-label` para acessibilidade.

## 16. Theme Refinements

Tema escuro refinado:
- cinza grafite
- cinza carvão
- azul petróleo discreto
- superfícies elevadas
- contraste suave
- sem preto absoluto
- sem branco agressivo

Arquivos:
- `ThemeContext.jsx`
- `theme.css`
- `global.css`

Aplicação:
- cards
- sidebar
- inputs
- dropdowns
- upload
- histórico
- gráfico
- toasts
- formulários

## 17. API Standardization

Auth:
- register
- login
- anonymous
- visitor alias
- session
- logout

Requests:
- create
- update status
- list
- details
- dashboard
- upload attachment
- list attachments

Profile:
- get
- update
- upload avatar

Preferences:
- get
- update

Ratings:
- create/update rating
- list ratings

Integração:
- Axios usa `/api` por padrão.
- Vite encaminha `/api` para `http://localhost:8080`.
- `X-User-Id` segue como ponte provisória até JWT completo.
- Axios tem timeout de 15s.
- Falhas tratadas são logadas em `console.debug` no desenvolvimento.

## 18. Persistent Database

H2:
- Modo arquivo em `backend/data/portalcidadao`.
- JDBC URL: `jdbc:h2:file:./data/portalcidadao;DB_CLOSE_DELAY=-1;AUTO_SERVER=TRUE`
- Dados persistem após reiniciar o backend.
- `backend/data/` é ignorado no Git.

Validado:
- Cadastro, solicitação, preferências e perfil permaneceram disponíveis após restart do runtime.

## 19. Performance Optimization

Implementado:
- Lazy loading por rota
- Cache local apenas com dados reais carregados da API
- Sem fallback mockado
- Skeleton loading leve
- `RequestsStatusLineChart` memoizado
- Animação curta no gráfico
- Build com chunks separados
- Revalidação de sessão isolada em rota protegida para evitar tela quebrada
- Frontend espera backend ficar pronto antes de iniciar, evitando chamadas prematuras.

## 20. Estrutura Atual

```text
portal-do-cidadao/
|-- backend/
|   |-- .mvn/wrapper/
|   |-- mvnw
|   |-- mvnw.cmd
|   |-- pom.xml
|   `-- src/main/
|       |-- java/br/com/portaldocidadao/
|       |   |-- config/
|       |   |-- controller/
|       |   |-- dto/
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
|   |   |-- contexts/
|   |   |-- hooks/
|   |   |-- layouts/
|   |   |-- pages/
|   |   |-- routes/
|   |   |-- services/
|   |   `-- styles/
|-- package.json
|-- package-lock.json
|-- agents.md
`-- README.md
```

## 21. Ambiente

Execução unificada:
```bash
npm install
npm run dev
```

Execução separada:
```bash
cd frontend
npm install
npm run dev
```

```bash
cd backend
./mvnw spring-boot:run
```

No Windows:
```bash
cd backend
mvnw.cmd spring-boot:run
```

H2:
- JDBC URL: `jdbc:h2:file:./data/portalcidadao`
- Usuário: `sa`
- Senha: vazia

## 22. Console Error Review

Executado em 2026-06-01 com Chrome via CDP:
- `/login`
- `/minhas-solicitacoes`
- `/configuracoes`
- `/perfil`
- sessão local inválida
- retorno para rota protegida

Resultado:
- `issueCount: 0`
- `whiteScreen: false`
- sem React errors
- sem warnings críticos
- sem erros de rota
- sem erro de provider/context

## 23. Validação Técnica

Executado em 2026-05-26:
- `npm run lint` em `frontend`: passou
- `npm run build` em `frontend`: passou
- `backend/mvnw.cmd test`: passou
- `npm run dev` na raiz: frontend 5173 e backend 8080 iniciaram com sucesso após liberar porta ocupada

Fluxo API real validado:
- cadastro real no H2
- login real
- dashboard antes/depois
- criação de solicitação
- upload real de anexo
- atualização de preferências
- atualização de perfil

Resultado do fluxo:
- usuário registrado: sim
- token recebido: sim
- dashboard inicial: 0 solicitações
- solicitação criada: ID 1
- upload respondeu sucesso
- dark mode persistido: sim
- perfil atualizado: sim
- dashboard final: 1 solicitação

Executado em 2026-06-01:
- `npm run lint` em `frontend`: passou
- `npm run build` em `frontend`: passou
- `backend/mvnw.cmd test`: passou
- `npm run dev` na raiz: passou com frontend 5173 e backend 8080
- Log de startup sem `WARN`, `ERROR`, proxy error, senha Spring gerada ou open-in-view warning
- Console review via Chrome CDP: passou com zero issues
- Persistência H2 em arquivo após restart: passou

## 24. Problemas Corrigidos

- Site caindo após login por sessão local não revalidada.
- Storage de autenticação sem notificação para layout.
- Sessão inválida mantendo rotas protegidas acessíveis.
- Backend com header obrigatório gerando erro pouco amigável.
- Frontend sem proxy `/api` no Vite.
- Execução separada de frontend/backend.
- Maven ausente no PATH local.
- Wrapper Windows quebrando ao receber path com barra final.
- Textos sem acentuação em frontend, backend e validações.
- Artefatos gerados (`node_modules`, `backend/uploads`) agora ignorados.
- Tela branca potencial no dashboard por estado incompleto.
- Warnings do React Router v7 eliminados por future flags.
- Proxy errors no startup eliminados com `wait-on`.
- Warnings Spring Security/open-in-view/H2 dialect removidos.
- H2 deixou de perder dados ao reiniciar.
- Storage local inválido agora é descartado sem quebrar renderização.

## 25. Riscos e Pendências Reais

- JWT completo ainda não foi implementado.
- `X-User-Id` ainda é ponte provisória.
- Upload local ainda não possui endpoint público para servir binários com segurança.
- Ainda não há migrations.
- Ainda não há testes automatizados de integração frontend/backend.
- Sidebar mobile recolhível ainda está pendente.
- OpenAPI ainda está pendente.
- H2 em arquivo ainda é ambiente local; produção futura deve usar banco dedicado.

## 26. Melhorias Futuras Planejadas

- JWT avançado
- Refresh token
- WebSocket
- Notificações realtime
- Painel admin
- Geolocalização
- Auditoria
- IA para classificação
- OCR em anexos
- SLA de solicitações
- Cloud storage
- Migrations
- OpenAPI
- CI/CD

## 27. Controle de Branches

Branch atual:
- `develop`

Branch base:
- `feature/system-stabilization`

Branch alvo:
- `develop`

Merge:
- Realizado localmente em `develop` pelo merge commit `c6fabd9` (`merge: integrate full system stabilization`).
- A branch `feature/full-system-stabilization` permanece como origem da revisão completa.

## 28. Histórico Técnico

2026-05-14:
- Criada estrutura inicial frontend/backend.
- Criados auth básico, cadastro, visitante, H2, tema e dashboard inicial.

2026-05-20:
- Criados Request, Rating, Profile e Preferences modules.
- Criado tema escuro, toast global, gráfico de linha, histórico redesenhado e lazy loading.

2026-05-26:
- Criada branch `feature/system-stabilization`.
- Removido modo demonstração e login fake.
- Removido fallback mockado do dashboard.
- Estabilizados endpoints de sessão e logout.
- Criação de solicitação passou a usar campos completos e prioridade automática.
- Implementado upload real de anexos.
- Implementado upload de avatar.
- Perfil passou a tratar visitante anônimo corretamente.
- Histórico removeu coluna responsável.
- Preferências ganharam rollback e loading por switch.
- Tema escuro foi refinado.
- Frontend validado com lint e build.
- Criada branch `feature/system-runtime-fixes`.
- Corrigido crash pós-login com revalidação de sessão.
- Criada execução unificada com `npm run dev` na raiz.
- Adicionado Maven Wrapper e validado backend com `mvnw.cmd test`.
- Padronizado UTF-8 em textos, toasts, validações e responses.
- Validado fluxo real ponta a ponta via API.
- Merge local realizado para `develop`.

2026-06-01:
- Criada branch `feature/full-system-stabilization`.
- Implementado ErrorBoundary global.
- Criado storage seguro para local/session storage.
- Dashboard, gráfico, histórico, avaliações e filtros receberam normalização defensiva.
- Preferências e tema passaram a normalizar dados antes de aplicar estado global.
- H2 configurado em modo arquivo persistente.
- Runtime passou a esperar backend antes de iniciar frontend.
- Removidos warnings críticos do console e startup.
- Validado fluxo real com persistência após restart.
- Merge local realizado para `develop`.

## 29. Histórico de Commits Recentes

- `94fc56b` - `fix(auth): resolve crash after login`
- `cd3073f` - `fix(session): stabilize authentication persistence`
- `818bc9d` - `fix(api): correct backend integration flows`
- `8f258ba` - `feat(runtime): create unified frontend/backend execution`
- `e11ffa1` - `feat(build): add maven wrapper support`
- `10480d9` - `fix(encoding): standardize utf-8 responses and texts`
- `e583190` - `refactor(runtime): optimize application startup`
- `129acf4` - `fix(build): correct maven wrapper windows startup`
- `76fbfd7` - `refactor(runtime): ignore generated runtime artifacts`
- Commit atual - `docs(project): synchronize agents.md with stabilization updates`
- `a091b87` - `merge: integrate system runtime fixes`
- `33402e6` - `fix(dashboard): resolve white screen and unsafe states`
- `10aea1c` - `fix(storage): add safe localStorage recovery`
- `8927980` - `feat(error-boundary): implement global crash protection`
- `92123aa` - `refactor(frontend): stabilize providers and contexts`
- `802c45e` - `refactor(requests): improve request synchronization`
- `bb604fb` - `refactor(api): standardize backend responses`
- `f218a5d` - `feat(database): persist h2 database in file mode`
- `e2a405c` - `refactor(backend): improve persistence stability`
- `313644d` - `fix(runtime): improve application runtime stability`
- `422b5a3` - `fix(console): resolve frontend runtime and console errors`
- `9319554` - `refactor(auth): stabilize session persistence`
- `01e7f9e` - `fix(runtime): wait for backend readiness during startup`
- `f2c5a24` - `docs(project): synchronize agents.md with full review`
- `c6fabd9` - `merge: integrate full system stabilization`

## 30. Atualizacao 2026-06-11

- Branch criada: `feature/full-stabilization-admin-panel`.
- `Minhas Solicitacoes` estabilizada para nao renderizar icones/componentes recuperados do cache.
- Filtros removidos do dashboard de solicitacoes.
- Status padronizados em `EM_ANDAMENTO`, `PENDENTE`, `CONCLUIDO` e `CANCELADO`.
- Endpoints administrativos criados em `/api/admin/requests`.
- Painel `/painel-admin` criado com metricas, graficos, tabela e edicao de status/andamento.
- Configuracoes passaram a usar rascunho local, botao de aplicar e modal de alteracoes nao salvas.
- Sidebar permanece escura no modo escuro.
- Perfil removeu o switch de notificacao e permite atualizacao segura de email.
- Sons do sistema adicionados para acoes principais quando habilitados.
- Validacoes executadas: `mvnw.cmd test`, `npm run lint` e `npm run build`.

## 31. Atualizacao Runtime 2026-06-11

- Corrigida a configuracao raiz de `npm run dev` para usar `concurrently` local.
- Dependencia raiz confirmada: `concurrently`.
- Scripts raiz atualizados:
  - `dev`: inicia backend e frontend com logs nomeados.
  - `dev:backend`: `cd backend && mvnw.cmd spring-boot:run`.
  - `dev:frontend`: `cd frontend && npm run dev`.
  - `install:all`: instala dependencias da raiz e do frontend.
  - `build`: executa build do frontend a partir da raiz.
- Maven Wrapper confirmado em `backend/mvnw`, `backend/mvnw.cmd` e `backend/.mvn/wrapper`.
- Compatibilidade Windows validada com `mvnw.cmd`.
- Integracao conferida:
  - Vite proxy `/api` aponta para `http://localhost:8080`.
  - CORS permite `http://localhost:5173`.
  - Endpoints de auth, requests, admin, settings e profile permanecem sob `/api`.
- Validacoes executadas:
  - `npm install`.
  - `cd frontend && npm install`.
  - `npm run build`.
  - `npm --prefix frontend run lint`.
  - `backend/mvnw.cmd test`.
  - `npm run dev` na raiz.
- Resultado do runtime:
  - Backend em `http://localhost:8080`.
  - Frontend em `http://localhost:5173`.
  - H2 em `http://localhost:8080/h2-console`.
  - Proxy `http://localhost:5173/api/health` retornou `200`.
- Pendente tecnico: `npm audit` ainda reporta vulnerabilidades em dependencias npm, sem bloquear o startup local.

## 32. Atualizacao Rating e Logo 2026-06-11

- Regra de avaliacao alterada: somente solicitacoes com status `CONCLUIDO` podem ser avaliadas.
- Frontend:
  - `MyRequestsPage.jsx` envia ao card de avaliacao apenas solicitacoes concluidas ainda nao avaliadas na sessao.
  - `RatingCard.jsx` filtra novamente por `CONCLUIDO`, desabilita select/estrelas/botao quando nao ha solicitacao concluida e exibe mensagem clara.
  - Apos avaliacao bem-sucedida, a nota e a solicitacao selecionada sao resetadas.
  - Toast de sucesso atualizado para `Avaliacao realizada com sucesso!`.
- Backend:
  - `RatingService.java` valida o status da solicitacao antes de criar ou atualizar rating.
  - Tentativa de avaliar solicitacao nao concluida retorna resposta padronizada com erro e mensagem `A avaliacao so pode ser realizada apos a conclusao da solicitacao.`.
  - Validacao existente de usuario, propriedade da solicitacao e rating unico por usuario/solicitacao foi mantida.
- Logo:
  - Nao havia arquivo de imagem anexado alem do prompt de texto; foram criados assets SVG equivalentes no projeto.
  - Criados `frontend/public/branding/logo-white.svg`, `logo-dark.svg` e `logo-icon-dark.svg`.
  - `PortalLogo.jsx` passou a usar assets de imagem com suporte a tom `light`, `dark` e `auto`.
  - Login e sidebar usam o logo branco sobre fundo escuro.
  - Favicon atualizado para o asset escuro.
- Arquivos principais alterados:
  - `backend/src/main/java/br/com/portaldocidadao/service/RatingService.java`.
  - `frontend/src/components/ratings/RatingCard.jsx`.
  - `frontend/src/pages/requests/MyRequestsPage.jsx`.
  - `frontend/src/components/branding/PortalLogo.jsx`.
  - `frontend/src/components/auth/AuthCard.jsx`.
  - `frontend/src/components/sidebar/Sidebar.jsx`.
  - `frontend/src/styles/global.css`.
  - `frontend/index.html`.
- Validacoes executadas:
  - `npm --prefix frontend run lint`.
  - `npm run build`.
  - `backend/mvnw.cmd -f backend/pom.xml clean test`.
  - `npm run dev` na raiz.
  - API runtime: rating de solicitacao `EM_ANDAMENTO` retornou `400`.
  - API runtime: apos atualizar status para `CONCLUIDO`, rating retornou sucesso.
  - Assets `/branding/logo-white.svg`, `/branding/logo-dark.svg`, `/branding/logo-icon-dark.svg` e `/login` retornaram `200`.
- Pendencia: substituir os SVGs gerados pelo arquivo oficial do usuario quando ele for anexado ao projeto.

## 33. Polimento Final 2026-06-11

- Textos visíveis, toasts, fallbacks, labels, respostas REST e mensagens Bean Validation revisados em português com acentuação correta.
- Nomenclatura consolidada em frontend e backend:
  - `Solicitações`
  - `Minhas Solicitações`
  - `Criar Solicitação`
  - `Configurações`
  - `Avaliação`
  - `Cidadão`
  - `Usuário`
- `Minhas Solicitações` passou a carregar `GET /api/ratings` ao abrir a tela.
- Solicitações já avaliadas pelo usuário são removidas do card de avaliação após refresh.
- Backend passou a bloquear segunda avaliação da mesma solicitação pelo mesmo usuário.
- Mensagem de duplicidade definida: `Esta solicitação já foi avaliada.`.
- Regra mantida: avaliação só é permitida quando a solicitação está com status `CONCLUIDO`.
- Banco local H2 de desenvolvimento foi resetado removendo apenas arquivos gerados em `backend/data/`.
- Uploads locais de desenvolvimento foram resetados removendo apenas arquivos gerados em `backend/uploads/`.
- Validações executadas:
  - `npm --prefix frontend run lint`: passou.
  - `npm run build`: passou.
  - `backend/mvnw.cmd -f backend/pom.xml clean test`: passou.
  - `npm run dev`: backend `8080` e frontend `5173` iniciaram.
  - Fluxo API validado: cadastro, dashboard, criação de solicitação, listagem admin, conclusão via admin, primeira avaliação e refresh lógico por `GET /api/ratings`.
  - Segunda avaliação da mesma solicitação retornou `400` com `Esta solicitação já foi avaliada.`.
  - Proxy Vite `http://localhost:5173/api/health` retornou `200`.
- Itens pendentes após esta etapa:
  - JWT real no lugar de `X-User-Id`.
  - Migrations para banco de produção.
  - Endpoint público seguro para servir anexos/avatares.
