# Portal do Cidadao

Sistema para abertura, acompanhamento e gestao de solicitacoes de servicos publicos.

## Stack

- Frontend: React, Vite, React Router, Axios, Bootstrap 5
- Backend: Spring Boot, Java 21, Maven, Spring Web, Spring Data JPA, Spring Security, Lombok, Validation
- Banco de dados: H2 local

## Estrutura

```text
portal-do-cidadao/
├── frontend/
├── backend/
├── agents.md
└── README.md
```

## Como executar

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Aplicacao: `http://localhost:5173`

### Backend

Instale Java 21 e Maven antes de executar.

```bash
cd backend
mvn spring-boot:run
```

API: `http://localhost:8080/api`

Console H2: `http://localhost:8080/h2-console`

Credenciais H2 locais:

- JDBC URL: `jdbc:h2:mem:portalcidadao`
- Usuario: `sa`
- Senha: vazia

## Git Flow

- `main`: producao
- `develop`: homologacao e desenvolvimento integrado
- `feature/*`: novas funcionalidades
- `fix/*`: correcoes
- `hotfix/*`: correcoes urgentes em producao
- `release/*`: preparacao de versoes

Todo commit deve seguir Conventional Commits.
