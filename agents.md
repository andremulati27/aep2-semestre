# Portal do Cidadão - Gestão Técnica

## 1. Visão Geral

O Portal do Cidadão é um sistema funcional para solicitações de serviços públicos. A aplicação opera com dados reais via API e H2: cadastro, login, sessão local, logout, solicitações, métricas, gráfico, histórico, anexos, avaliações, perfil, avatar e preferências.

Stack:
- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Gráficos e ícones: Recharts, Lucide React
- Backend: Spring Boot, Java 21, Maven Wrapper, Spring Web, Spring Data JPA, Spring Security, Lombok, Validation
- Banco: H2 em memória para desenvolvimento local
- Runtime raiz: `npm run dev` com `concurrently`

Arquitetura:
- Monorepo com `frontend` e `backend`
- Frontend SPA modular com pages, components, services, contexts, routes, layouts e styles
- Backend REST em camadas: controller, service, repository, dto, entity, exception e config
- Responses padronizados com `ApiResponse<T>`
- Persistência real em H2 para usuários, acessos, solicitações, anexos, avaliações e preferências
- Upload local modular em `backend/uploads/requests` e `backend/uploads/avatars`

## 2. System Stabilization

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

## 3. Unified Execution

Arquivos:
- `package.json`
- `package-lock.json`
- `backend/mvnw`
- `backend/mvnw.cmd`
- `backend/.mvn/wrapper/maven-wrapper.properties`
- `backend/.mvn/wrapper/maven-wrapper.jar`

Scripts raiz:
```bash
npm install
npm run dev
```

O script `dev` inicia:
- Backend: `cd backend && mvnw.cmd spring-boot:run`
- Frontend: `npm --prefix frontend run dev`

Melhorias:
- Logs separados por processo com `concurrently`.
- `--kill-others-on-fail` evita processos órfãos quando um lado falha.
- Frontend usa proxy `/api` para `http://localhost:8080`, reduzindo risco de CORS no desenvolvimento.

Portas:
- Frontend: `5173`
- Backend: `8080`
- H2 Console: `8080/h2-console`

## 4. UTF-8 Standardization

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

## 5. Real Authentication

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

## 6. Session Management

Frontend:
- `authStorage.js` centraliza leitura, escrita, atualização e limpeza da sessão.
- Mudanças de sessão disparam evento `portal:auth-changed`.
- `DashboardLayout` atualiza sidebar quando a sessão muda.
- `keepLogged=true` usa `localStorage`.
- `keepLogged=false` usa `sessionStorage`.
- `ProtectedRoute` valida token local e usuário no backend antes de liberar a rota.

Backend:
- `/api/auth/session` recarrega sessão por `X-User-Id`.
- `/api/auth/logout` estabiliza contrato REST para encerramento de sessão.
- Header ausente retorna resposta padronizada de sessão inválida.

## 7. Dynamic Dashboard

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

## 8. Request Improvements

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

## 9. Upload System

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

Avatar:
- Endpoint `POST /api/profile/avatar`
- Persiste `avatarPath` em `UserEntity`
- Visitantes temporários não podem alterar avatar

## 10. Profile Module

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

## 11. Settings Persistence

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

## 12. Theme Refinements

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

## 13. API Stabilization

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

## 14. Performance Optimization

Implementado:
- Lazy loading por rota
- Cache local apenas com dados reais carregados da API
- Sem fallback mockado
- Skeleton loading leve
- `RequestsStatusLineChart` memoizado
- Animação curta no gráfico
- Build com chunks separados
- Revalidação de sessão isolada em rota protegida para evitar tela quebrada

## 15. Estrutura Atual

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

## 16. Ambiente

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
- JDBC URL: `jdbc:h2:mem:portalcidadao`
- Usuário: `sa`
- Senha: vazia

## 17. Validação Técnica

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

## 18. Problemas Corrigidos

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

## 19. Riscos e Pendências Reais

- JWT completo ainda não foi implementado.
- `X-User-Id` ainda é ponte provisória.
- Upload local ainda não possui endpoint público para servir binários com segurança.
- H2 em memória perde dados ao reiniciar.
- Ainda não há migrations.
- Ainda não há testes automatizados de integração frontend/backend.
- Sidebar mobile recolhível ainda está pendente.
- OpenAPI ainda está pendente.

## 20. Melhorias Futuras Planejadas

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

## 21. Controle de Branches

Branch atual:
- `develop`

Branch base:
- `feature/system-stabilization`

Branch alvo:
- `develop`

Merge:
- Realizado localmente em `develop` pelo merge commit `a091b87` (`merge: integrate system runtime fixes`).
- A branch `feature/system-runtime-fixes` permanece como origem da estabilização.

## 22. Histórico Técnico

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

## 23. Histórico de Commits Recentes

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
