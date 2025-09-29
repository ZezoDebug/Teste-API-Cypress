# :microscope: Testes Automatizados com Cypress

**Testes Automatizados com Cypress** é um projeto educacional que valida endpoints da [Fake Store API](https://fakestoreapi.com).
O objetivo é simular fluxos reais de **cadastro, consulta e manipulação de produtos** via **requisições HTTP** automatizadas com Cypress.

---

> [!IMPORTANT]
> :scroll: Licença:

> Projeto desenvolvido para **fins educacionais** na disciplina de Testes e Qualidade de Software.
> Livre para modificar, adaptar e evoluir.

> **Obs:** Informações sobre os colaboradores e a instituição estão no final deste README.

---

## :dart: Objetivos de Aprendizagem

- Entender a aplicação de **testes automatizados de API**.
- Praticar o uso do **Cypress** em cenários de `GET`, `POST`, `PUT` e `DELETE`.
- Aprender a **validar status code** e **estrutura de resposta**.
- Desenvolver disciplina na **escrita de testes claros e organizados**.

---

## :open_file_folder: Estrutura do Projeto

- `cypress/e2e/API/carts.cy.js` → Casos de teste dos carrinhos.
- `cypress/e2e/API/products.cy.js` → Casos de teste dos produtos.
- `cypress/e2e/API/users.cy.js` → Casos de teste dos usuários.
- `cypress.config.js` → Arquivo de configuração do Cypress.

---

## :gear: Como Executar

- [Node.js](https://nodejs.org/)
- [Cypress](https://www.cypress.io/)

### Passos

1. Clone o repositório do projeto.

2. Instale as dependências:
````
    npm install
````

3. Execute os testes em modo interativo:
````
    npx cypress open
````
Ou em modo headless:
````
    npx cypress run
````

---

## :white_check_mark: Boas Práticas Aplicadas

- Escrita de testes no formato **BDD** (*DADO* / *QUANDO* / *ENTÃO*).
- Uso de **payloads organizados** em objetos JSON.
- Validação **de status code** e **estrutura de resposta**.
- Testes independentes e claros, simulando cenários reais.

---

## Informacões Adicionais

- **Nome:**  Felipe Souza Garcia | **RA:** 1990279 :man_technologist:
- **Nome:** Joaquim Fernando Santana Moreira | **RA:** 1993917 :man_technologist:
- **Nome:** José Vitor de Almida Lima | **RA:** 1994104 :man_technologist:

### Informações Acadêmicas
- **Universidade:** UNIMAR - Universidade de Marília :school:
- **Curso:** Analise e Desenvolvimento de Sistemas :mortar_board:
- **Disciplina:** Testes e Qualidade de Software :computer:
- **Docente:** Michele Caroline Teixeira de Oliveira :woman_teacher: