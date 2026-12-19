# WebCom QA — UNIPÊ

Artefatos de qualidade do projeto **WebCom** (https://automationexercise.com/), referentes à atividade *Projeto para Conclusão do Módulo — Parte II*.

Repositório: https://github.com/IgorLohan/webcom-qa  
Convite de colaboração enviado para `faellima`.

## Conteúdo

| Caminho | Descrição |
|---|---|
| `docs/01-plano-de-testes.md` | Planejamento, escopo e estratégia para 1 semana |
| `docs/02-casos-de-teste-manuais.md` | 16 casos manuais, 4 por requisito |
| `docs/03-execucao-testes-manuais.md` | Resultado da execução |
| `docs/04-relatorio-de-defeitos.md` | Defeitos e melhorias |
| `docs/05-parecer.md` | Parecer de liberação: **Reprovado** |
| `docs/evidencias/` | Capturas da execução |
| `cypress/e2e/` | 8 testes E2E e 3 testes de API |
| `.github/workflows/cypress.yml` | Pipeline GitHub Actions |
| `jmeter/webcom-performance.jmx` | Carga com 1.000+ requisições HTTP |

A pasta `entrega/` contém as versões em PDF para envio.

## Como executar a automação

```bash
npm install
npx cypress run
```

Para abrir o Cypress:

```bash
npx cypress open
```

## Parecer

**Reprovado** para produção, por falhas críticas em quantidade/total do pedido, validação de pagamento e exposição de debug.
