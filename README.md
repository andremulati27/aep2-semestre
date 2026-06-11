# Portal do Cidadao

Sistema para abertura, acompanhamento e gestao de solicitacoes de servicos publicos.

## Stack

- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Backend: Spring Boot, Java 21, Maven Wrapper, Spring Web, Spring Data JPA, Spring Security, Lombok, Validation
- Banco de dados: H2 local em arquivo

## Estrutura

```text
portal-do-cidadao/
|-- frontend/
|-- backend/
|-- package.json
|-- agents.md
`-- README.md
```

## Como executar

### Preparar dependencias

```bash
npm run install:all
```

Esse comando instala as dependencias da raiz e do frontend.

### Execucao unificada

```bash
npm run dev
```

O comando usa `concurrently` instalado localmente no projeto, sem depender de instalacao global.

Servicos:

- Frontend: `http://localhost:5173`
- API: `http://localhost:8080/api`
- Console H2: `http://localhost:8080/h2-console`

Scripts executados:

- Backend: `cd backend && mvnw.cmd spring-boot:run`
- Frontend: `cd frontend && npm run dev`

### Frontend separado

```bash
cd frontend
npm install
npm run dev
```

Aplicacao: `http://localhost:5173`

### Backend separado

Instale Java 21 antes de executar. O Maven Wrapper ja esta incluido.

Windows CMD/PowerShell:

```bash
cd backend
mvnw.cmd spring-boot:run
```

Git Bash, se necessario:

```bash
cd backend
./mvnw.cmd spring-boot:run
```

API: `http://localhost:8080/api`

Console H2: `http://localhost:8080/h2-console`

Credenciais H2 locais:

- JDBC URL: `jdbc:h2:file:./data/portalcidadao`
- Usuario: `sa`
- Senha: vazia

## Integracao local

- O Vite proxy encaminha `/api` para `http://localhost:8080`.
- O backend libera CORS para `http://localhost:5173`.
- O frontend usa `/api` como base URL padrao.
- Os fluxos de login, cadastro, solicitacoes, painel admin, configuracoes e perfil usam endpoints sob `/api`.

## Git Flow

- `main`: producao
- `develop`: homologacao e desenvolvimento integrado
- `feature/*`: novas funcionalidades
- `fix/*`: correcoes
- `hotfix/*`: correcoes urgentes em producao
- `release/*`: preparacao de versoes

Todo commit deve seguir Conventional Commits.
