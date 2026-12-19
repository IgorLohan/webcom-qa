# Execução da Automação Cypress

**Data:** 19/12/2026  
**Comando:** `npx cypress run`  
**Resultado:** 11 testes, 11 aprovados, 0 falhas

| Spec | Testes | Resultado |
|---|---|---|
| `01-registro.cy.js` | CT-REG-01, CT-REG-02 | Passou |
| `02-pesquisa.cy.js` | CT-PES-01, CT-PES-02 | Passou |
| `03-carrinho.cy.js` | CT-CAR-01, CT-CAR-02 | Passou |
| `04-checkout.cy.js` | CT-CHK-01, CT-CHK-02 | Passou |
| `05-api.cy.js` | CT-API-01, CT-API-02, CT-API-03 | Passou |

A suíte automatizada cobre os fluxos felizes e as regras que o sistema já atende. Os defeitos críticos (quantidade 0, pagamento inválido, debug, descrição ausente) permanecem na execução manual e no relatório de defeitos, para não serem mascarados pela pipeline.
