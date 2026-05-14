# Portal do Cidadao - Gestao Tecnica

## 1. Visao Geral do Projeto

O Portal do Cidadao e um sistema para solicitacoes de servicos publicos. Cidadaos poderao abrir solicitacoes, acompanhar status, visualizar historico, editar perfil e receber atualizacoes. Administradores poderao gerenciar solicitacoes, atualizar status, visualizar dashboards e gerenciar usuarios.

Stack utilizada:
- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Backend: Spring Boot, Java 21, Maven, Spring Web, Spring Data JPA, Spring Security, Lombok, Validation
- Banco de dados: H2 local inicialmente
- IDE alvo: VS Code

Arquitetura:
- Monorepo com modulos `frontend` e `backend`
- Frontend SPA organizado por paginas, componentes, servicos, hooks e rotas
- Backend REST em camadas: controller, service, repository, dto, entity, exception e config
- Banco H2 em memoria para desenvolvimento local

Estrutura das pastas:
- `frontend/`: aplicacao React com Vite
- `backend/`: API Spring Boot
- `agents.md`: centro de gestao tecnica do projeto
- `README.md`: instrucoes gerais de uso

## 2. Checklist Geral do Projeto

Frontend:
- [x] Estrutura inicial React + Vite
- [x] Bootstrap 5 configurado
- [x] React Router configurado
- [x] Axios configurado em service base
- [x] ESLint configurado
- [x] Prettier configurado
- [x] Alias `@` configurado
- [/] Estrutura base de paginas
- [ ] Fluxos de autenticacao
- [ ] Dashboard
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
- [ ] Autenticacao JWT
- [ ] Regras de negocio de solicitacoes

Banco de dados:
- [x] H2 configurado
- [x] Console H2 habilitado
- [x] Credenciais locais documentadas
- [ ] Modelo fisico definitivo
- [ ] Migrations

Autenticacao:
- [ ] Login
- [ ] Cadastro
- [ ] JWT
- [ ] Perfis de acesso
- [ ] Protecao de rotas

Infraestrutura:
- [x] Monorepo organizado
- [x] `.gitignore` configurado
- [x] Git Flow inicial em `develop`
- [ ] Pipeline CI
- [ ] Docker

Deploy:
- [ ] Estrategia de deploy
- [ ] Ambientes de homologacao e producao
- [ ] Release v1.0.0

Documentacao:
- [x] `agents.md` criado
- [x] `README.md` criado
- [x] Padroes iniciais documentados
- [ ] Documentacao da API

## 3. Funcionalidades

Implementadas:
- Infraestrutura inicial do monorepo
- Configuracao base do frontend
- Configuracao base do backend
- Configuracao inicial do H2
- Configuracao inicial de CORS
- Tratamento global inicial de erros no backend
- Service Axios base no frontend

Em desenvolvimento:
- Estrutura base de paginas do frontend
- Contrato REST inicial da API

Pendentes:
- Login
- Cadastro
- JWT
- Perfis de acesso
- Criacao de solicitacoes
- Listagem de solicitacoes
- Detalhamento de solicitacoes
- Atualizacao de status
- Anexos
- Dashboard de metricas
- Gestao de usuarios
- Gestao de categorias
- Gestao de status

## 4. Historico Tecnico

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

Arquivos criados:

- `.gitignore`
- `README.md`
- `agents.md`
- `frontend/package.json`
- `frontend/package-lock.json`
- `frontend/index.html`
- `frontend/vite.config.js`
- `frontend/eslint.config.js`
- `frontend/.prettierrc`
- `frontend/.env.example`
- `frontend/src/main.jsx`
- `frontend/src/App.jsx`
- `frontend/src/routes/AppRoutes.jsx`
- `frontend/src/pages/HomePage.jsx`
- `frontend/src/pages/NotFoundPage.jsx`
- `frontend/src/services/api.js`
- `frontend/src/styles/global.css`
- `backend/pom.xml`
- `backend/src/main/java/br/com/portaldocidadao/PortalDoCidadaoApplication.java`
- `backend/src/main/java/br/com/portaldocidadao/config/CorsConfig.java`
- `backend/src/main/java/br/com/portaldocidadao/config/SecurityConfig.java`
- `backend/src/main/java/br/com/portaldocidadao/controller/HealthController.java`
- `backend/src/main/java/br/com/portaldocidadao/dto/ApiResponse.java`
- `backend/src/main/java/br/com/portaldocidadao/exception/GlobalExceptionHandler.java`
- `backend/src/main/resources/application.yml`

Dependencias adicionadas:
- Frontend: `@vitejs/plugin-react`, `vite`, `react`, `react-dom`, `react-router-dom`, `axios`, `bootstrap`, `eslint`, `@eslint/js`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals`, `prettier`
- Backend: Spring Boot Starter Web, Data JPA, Security, Validation, H2, Lombok, Spring Boot Starter Test, Spring Security Test

## 5. Proximos Passos

Tarefas prioritarias:
- Instalar dependencias do frontend com `npm install`
- Instalar Java 21 e Maven no ambiente local
- Validar inicializacao do frontend com `npm run dev`
- Validar inicializacao do backend com `mvn spring-boot:run`
- Criar branch `feature/authentication` a partir de `develop`
- Implementar autenticao JWT e perfis de acesso

Melhorias futuras:
- Adicionar Docker Compose
- Adicionar migrations com Flyway ou Liquibase
- Adicionar OpenAPI/Swagger
- Adicionar pipeline CI

Pendencias:
- Java e Maven nao estao disponiveis no PATH local no momento da criacao inicial.
- Dependencias npm instaladas e lockfile gerado.
- Testes automatizados do backend ainda nao foram executados por ausencia de Java/Maven no PATH.
- Frontend validado com `npm run lint` e `npm run build`.

## 6. Estrutura Atual do Projeto

```text
portal-do-cidadao/
├── backend/
│   ├── pom.xml
│   └── src/
│       └── main/
│           ├── java/br/com/portaldocidadao/
│           │   ├── config/
│           │   ├── controller/
│           │   ├── dto/
│           │   ├── entity/
│           │   ├── exception/
│           │   ├── repository/
│           │   ├── service/
│           │   └── PortalDoCidadaoApplication.java
│           └── resources/application.yml
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   └── styles/
│   ├── index.html
│   └── package.json
├── agents.md
└── README.md
```

Responsabilidades:
- `backend/config`: configuracoes transversais de CORS, security e infraestrutura
- `backend/controller`: endpoints REST
- `backend/dto`: contratos de entrada e saida da API
- `backend/entity`: entidades JPA
- `backend/exception`: tratamento de erros
- `backend/repository`: acesso a dados
- `backend/service`: regras de negocio
- `frontend/components`: componentes reutilizaveis
- `frontend/hooks`: hooks reutilizaveis
- `frontend/pages`: paginas roteadas
- `frontend/routes`: configuracao de rotas
- `frontend/services`: clientes HTTP e integracoes
- `frontend/styles`: estilos globais

## 7. Padroes do Projeto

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
- Paginas em `frontend/src/pages`
- Rotas centralizadas em `frontend/src/routes/AppRoutes.jsx`
- Services HTTP em `frontend/src/services`

Padrao REST:
- Base path da API: `/api`
- Recursos no plural quando houver dominio definido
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

## 8. Ambiente e Configuracao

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
- Ainda nao ha usuarios da aplicacao criados.
- H2 usa usuario `sa` sem senha em ambiente local.

## 9. Controle de Branches

Branch atual:
- `develop`

Features em andamento:
- Nenhuma feature funcional iniciada. Infraestrutura base em criacao.

Merges realizados:
- Nenhum merge realizado.

Status da develop:
- Branch de desenvolvimento criada e usada para a configuracao inicial. Contem os commits iniciais de infraestrutura e documentacao.

Status da main:
- Branch criada a partir do commit inicial de infraestrutura. Esta atras da `develop` ate a proxima homologacao.

Releases realizadas:
- Nenhuma release realizada.

## 10. Historico de Commits

Observacao: esta secao registra commits ate a ultima atualizacao documental concluida. O commit que altera esta propria secao pode aparecer apenas na proxima manutencao do `agents.md`.

- `9d7e889` - `chore(project): scaffold portal infrastructure` - 2026-05-14 - Codex
- `758d2f5` - `docs(project): document initial governance` - 2026-05-14 - Codex
- `cfccdb3` - `docs(project): update technical history` - 2026-05-14 - Codex
