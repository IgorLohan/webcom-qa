# Parecer de Liberação — WebCom

**Aplicação:** WebCom  
**URL:** https://automationexercise.com/  
**Data:** 19/12/2026  
**Base da decisão:** plano de testes, 16 casos manuais, exploração dirigida a risco, suíte Cypress e análise dos defeitos.

## Decisão

**Reprovado**

O WebCom **não deve ser liberado para produção**.

## Justificativa

Os fluxos felizes existem: é possível criar conta, pesquisar produto, adicionar item ao carrinho e chegar à tela **Order Placed!**. Isso, porém, não basta para uma liberação.

A decisão é **Reprovado** porque há defeitos críticos abertos em pontos que definem se uma compra é válida:

1. **O pedido pode ser confirmado com quantidade 0 e total Rs. 0.** A regra mínima de venda não é garantida.
2. **O pagamento aceita dados inválidos.** Cartão `abcd`, CVC `1` e validade `13/2020` geram a mesma confirmação de um pagamento aparentemente válido.
3. **A aplicação está com `DEBUG = True`.** O acesso a `/logout` sem sessão expõe stack trace e configuração interna.

Além disso, requisitos da própria atividade não foram plenamente atendidos:

- a pesquisa e os detalhes não apresentam a descrição do produto;
- a senha não possui regra mínima observável;
- a fatura pode ser baixada sem autenticação e sai sem o nome do cliente;
- a API devolve dados cadastrais apenas com o e-mail.

## O que funcionou

- Cadastro válido e login após Continue
- Bloqueio de e-mail duplicado
- Pesquisa por termo existente, com nome e preço
- Inclusão de item no carrinho com quantidade válida
- Checkout autenticado pelo botão do carrinho
- Bloqueio do visitante quando o checkout parte do carrinho
- Confirmação visual do pedido no fluxo feliz

## Condição para reavaliação

Uma nova rodada só deve considerar **Aprovado** ou **Aprovado com Ressalvas** depois de:

- bloquear quantidade menor que 1 e total zero;
- recusar pagamento inválido;
- desligar o modo debug e tratar o logout;
- proteger fatura, checkout, pagamento e consulta de usuário;
- exibir a descrição do produto.

Enquanto esses pontos permanecerem abertos, a liberação para produção permanece **Reprovado**.
