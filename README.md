# Portal do Cidadão

Sistema para abertura, acompanhamento e gestão de solicitações de serviços públicos.

## Stack

- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Backend: Spring Boot, Java 21, Maven Wrapper, Spring Web, Spring Data JPA, Spring Security, Lombok, Validation
- Banco de dados: H2 local em arquivo

## Estrutura

```text
portal-do-cidadao/
├── frontend/
├── backend/
├── package.json
├── agents.md
└── README.md
```

## Como executar

### Execução unificada

```bash
npm install
npm run dev
```

Frontend: `http://localhost:5173`

API: `http://localhost:8080/api`

Console H2: `http://localhost:8080/h2-console`

### Frontend separado

```bash
cd frontend
npm install
npm run dev
```

Aplicação: `http://localhost:5173`

### Backend separado

Instale Java 21 antes de executar. O Maven Wrapper já está incluído.

```bash
cd backend
mvnw.cmd spring-boot:run
```

API: `http://localhost:8080/api`

Console H2: `http://localhost:8080/h2-console`

Credenciais H2 locais:

- JDBC URL: `jdbc:h2:file:./data/portalcidadao`
- Usuário: `sa`
- Senha: vazia

## Git Flow

- `main`: produção
- `develop`: homologação e desenvolvimento integrado
- `feature/*`: novas funcionalidades
- `fix/*`: correções
- `hotfix/*`: correções urgentes em produção
- `release/*`: preparação de versões

Todo commit deve seguir Conventional Commits.
