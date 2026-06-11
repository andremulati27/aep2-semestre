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
