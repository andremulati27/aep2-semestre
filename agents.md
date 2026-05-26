# Portal do Cidadao - Gestao Tecnica

## 1. Visao Geral

O Portal do Cidadao e um sistema funcional para solicitacoes de servicos publicos. A aplicacao agora opera com dados reais via API e H2: cadastro, login, sessao local, logout, solicitacoes, metricas, grafico, historico, anexos, avaliacoes, perfil, avatar e preferencias.

Stack:
- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Graficos e icones: Recharts, Lucide React
- Backend: Spring Boot, Java 21, Maven, Spring Web, Spring Data JPA, Spring Security, Lombok, Validation
- Banco: H2 em memoria para desenvolvimento local

Arquitetura:
- Monorepo com `frontend` e `backend`
- Frontend SPA modular com pages, components, services, contexts, routes, layouts e styles
- Backend REST em camadas: controller, service, repository, dto, entity, exception e config
- Responses padronizados com `ApiResponse<T>`
- Persistencia real em H2 para usuarios, acessos, solicitacoes, anexos, avaliacoes e preferencias
- Upload local modular em `uploads/requests` e `uploads/avatars`

## 2. Production Readiness

Removido:
- Modo demonstracao
- Login fake por `admin@.com / 1234`
- Sessao local mockada
- Fallback fake de autenticacao
- Fallback mockado do dashboard
- `dashboardService.js` com dados estaticos
- Cards e metricas baseados em arrays mockados

Mantido:
- Acesso visitante real, persistido no H2 com role `VISITOR`
- Token temporario UUID no `AuthResponse`, ainda preparado para evolucao futura para JWT
- `X-User-Id` como ponte provisoria ate JWT completo

Estado atual:
- O sistema depende de API + H2 para os dados funcionais.
- O dashboard pode usar cache local apenas como dado previamente carregado de API real.
- Sem Maven no PATH local, o backend ainda nao foi compilado nesta maquina.

## 3. Checklist Atual

Frontend:
- [x] Cadastro real
- [x] Login real
- [x] Logout funcional
- [x] Recuperacao local de sessao
- [x] Protecao inicial de rotas
- [x] Toast global
- [x] Tema claro/escuro
- [x] Preferencias persistidas
- [x] Dashboard dinamico via API
- [x] Metricas reais do usuario
- [x] Grafico real via API
- [x] Historico real
- [x] Criacao real de solicitacao
- [x] Upload real de anexos
- [x] Perfil real
- [x] Upload real de avatar
- [x] Tratamento de visitante anonimo no perfil
- [x] Lazy loading por rota
- [x] Skeleton loading leve
- [ ] JWT completo
- [ ] Sidebar mobile recolhivel

Backend:
- [x] Auth register/login/anonymous/session/logout
- [x] BCrypt
- [x] Request Module
- [x] Attachment System
- [x] Priority Classifier
- [x] Rating Module
- [x] Profile Module
- [x] Avatar upload
- [x] User Preferences Module
- [x] Relacionamentos JPA principais
- [x] Validacao de upload por tipo e tamanho
- [ ] JWT completo
- [ ] Autorizacao por roles
- [ ] Migrations
- [ ] OpenAPI

## 4. Real Authentication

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
5. Frontend salva `AuthResponse` em storage conforme preferencia `keepLogged`.
6. Rotas protegidas exigem token local temporario.
7. Logout chama API e limpa `localStorage`/`sessionStorage`.

Pendente:
- Substituir token UUID por JWT assinado.
- Derivar usuario autenticado do token, removendo `X-User-Id`.

## 5. Session Management

Frontend:
- `authStorage.js` centraliza leitura, escrita, atualizacao e limpeza da sessao.
- `keepLogged=true` usa `localStorage`.
- `keepLogged=false` usa `sessionStorage`.
- Sidebar possui acao de logout.

Backend:
- `/api/auth/session` recarrega sessao por `X-User-Id`.
- `/api/auth/logout` estabiliza contrato REST para encerramento de sessao.

## 6. Dynamic Dashboard

Rota:
- `/minhas-solicitacoes`

Dados:
- `GET /api/requests/dashboard`
- Metricas calculadas no backend a partir de `service_requests`
- Grafico de linha com serie real de status por dia
- Historico real do usuario autenticado
- Avaliacoes reais vinculadas ao usuario e solicitacao

Cards:
- Total real
- Pendentes reais
- Concluidas reais
- Em analise reais

Grafico:
- Titulo: `Solicitacoes`
- Recharts
- Linhas:
  - amarelo: pendente
  - azul: em andamento
  - verde: concluida
- Memoizacao com `React.memo` e `useMemo`
- Animacao curta para evitar travamento

Historico:
- Coluna de responsavel removida
- Exibe protocolo, titulo, categoria, status, prioridade, data, anexos e andamento
- Layout responsivo em tabela/card hibrido

## 7. Request Improvements

Campos de criacao:
- `title`
- `description`
- `category`
- `location`
- `occurrenceType`
- `observations`

Prioridade:
- Nao e mais escolhida manualmente.
- `RequestPriorityService` classifica automaticamente:
  - `ALTA`: vazamento, risco, emergencia, urgente, alagamento, buraco, acidente
  - `MEDIA`: iluminacao, luz, poste, semaforo, transporte, saude
  - `BAIXA`: limpeza, entulho, pintura, capina, jardinagem

Endpoints:
- `GET /api/requests`
- `GET /api/requests/dashboard`
- `GET /api/requests/{requestId}`
- `POST /api/requests`
- `PATCH /api/requests/{requestId}/status`
- `GET /api/requests/{requestId}/attachments`
- `POST /api/requests/{requestId}/attachments`

## 8. Upload System

Request Attachment:
- Entity: `RequestAttachmentEntity`
- Repository: `RequestAttachmentRepository`
- DTO: `RequestAttachmentResponse`
- Relacionamentos:
  - anexo -> solicitacao
  - anexo -> usuario

Persistido:
- nome do arquivo
- caminho local
- content type
- tamanho
- usuario
- solicitacao
- data de criacao

Validacoes:
- arquivo obrigatorio
- apenas `image/*`
- limite de 5MB

Frontend:
- Drag and drop no formulario de criacao
- Preview local antes do envio
- Upload apos criacao da solicitacao
- Preparado para multiplos anexos

Avatar:
- Endpoint `POST /api/profile/avatar`
- Persiste `avatarPath` em `UserEntity`
- Visitantes temporarios nao podem alterar avatar

## 9. Profile Module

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
- Usuario real pode editar nome, telefone e notificacoes.
- Usuario visitante visualiza `Usuario Visitante`.
- Visitante nao ve dados pessoais editaveis e nao pode enviar avatar.
- Atualizacao de perfil sincroniza storage local quando nome/email mudam.

## 10. Settings Persistence

Endpoint:
- `GET /api/preferences`
- `PUT /api/preferences`

Entity:
- `UserPreferenceEntity`

Switches:
- Receber notificacoes
- Modo escuro
- Manter logado
- Sons do sistema
- Notificacoes por email
- Compactar dashboard
- Exibir historico recente
- Auto atualizar solicitacoes

Melhorias:
- Atualizacao otimista
- Rollback visual se API falhar
- Loading individual por switch
- Toast de sucesso/erro
- `notifications` sincroniza `UserEntity.notificationsEnabled`

## 11. Theme Refinements

Tema escuro refinado:
- cinza grafite
- cinza carvao
- azul petroleo discreto
- superficies elevadas
- contraste suave
- sem preto absoluto
- sem branco agressivo

Arquivos:
- `ThemeContext.jsx`
- `theme.css`
- `global.css`

Aplicacao:
- cards
- sidebar
- inputs
- dropdowns
- upload
- historico
- grafico
- toasts
- formularios

## 12. API Stabilization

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

## 13. Performance Optimization

Implementado:
- Lazy loading por rota
- Cache local apenas com dados reais carregados da API
- Sem fallback mockado
- Skeleton loading leve
- `RequestsStatusLineChart` memoizado
- Animacao curta no grafico
- Build com chunks separados

Validacao frontend:
- `npm run lint`: passou
- `npm run build`: passou

Validacao backend:
- `mvn test`: bloqueado porque `mvn` nao esta disponivel no PATH local

## 14. Estrutura Atual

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
|   |   |-- contexts/
|   |   |-- hooks/
|   |   |-- layouts/
|   |   |-- pages/
|   |   |-- routes/
|   |   |-- services/
|   |   `-- styles/
|-- agents.md
`-- README.md
```

## 15. Ambiente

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

H2:
- JDBC URL: `jdbc:h2:mem:portalcidadao`
- Usuario: `sa`
- Senha: vazia

## 16. Riscos e Pendencias Reais

- Maven nao esta disponivel no PATH local, impedindo validacao backend.
- JWT completo ainda nao foi implementado.
- `X-User-Id` ainda e ponte provisoria.
- Upload local ainda nao possui endpoint publico para servir binarios com seguranca.
- H2 em memoria perde dados ao reiniciar.
- Ainda nao ha migrations.
- Ainda nao ha testes automatizados backend/frontend.

## 17. Melhorias Futuras Planejadas

- JWT avancado
- Refresh token
- WebSocket
- Notificacoes realtime
- Painel admin
- Geolocalizacao
- Auditoria
- IA para classificacao
- OCR em anexos
- SLA de solicitacoes
- Cloud storage
- Migrations
- OpenAPI
- Maven Wrapper
- CI/CD

## 18. Controle de Branches

Branch atual:
- `feature/system-stabilization`

Branch base:
- `feature/request-enhancements`

Branch alvo:
- `develop`

Merge:
- Nao realizado porque backend nao pode ser validado sem Maven no PATH.

## 19. Historico Tecnico

2026-05-14:
- Criada estrutura inicial frontend/backend.
- Criados auth basico, cadastro, visitante, H2, tema e dashboard inicial.

2026-05-20:
- Criados Request, Rating, Profile e Preferences modules.
- Criado tema escuro, toast global, grafico de linha, historico redesenhado e lazy loading.

2026-05-26:
- Criada branch `feature/system-stabilization`.
- Removido modo demonstracao e login fake.
- Removido fallback mockado do dashboard.
- Estabilizados endpoints de sessao e logout.
- Criacao de solicitacao passou a usar campos completos e prioridade automatica.
- Implementado upload real de anexos.
- Implementado upload de avatar.
- Perfil passou a tratar visitante anonimo corretamente.
- Historico removeu coluna responsavel.
- Preferencias ganharam rollback e loading por switch.
- Tema escuro foi refinado.
- Frontend validado com lint e build.

## 20. Historico de Commits Recentes

- `e567ac0` - `refactor(auth): remove demo authentication flow`
- `8015134` - `feat(auth): implement real login persistence`
- `dcc309c` - `feat(api): stabilize backend integrations`
- `fb3a43c` - `feat(requests): connect dashboard to real data`
- `b31091e` - `feat(upload): finalize attachment persistence`
- `d264862` - `feat(priority): create automatic priority classifier`
- `d18624d` - `refactor(settings): persist user preferences correctly`
- `95033e0` - `refactor(profile): integrate real profile management`
- `532b521` - `refactor(performance): optimize dashboard rendering`
- `880cba6` - `refactor(ui): improve history layout structure`
- `01a992d` - `refactor(project): remove remaining mocks and placeholders`

Observacao:
- O commit desta atualizacao documental aparece no proximo ciclo de manutencao.
