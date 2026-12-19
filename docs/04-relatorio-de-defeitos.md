# Relatório de Defeitos e Melhorias — WebCom

**Padrão de registro:** identificador, ambiente, severidade, prioridade, pré-condição, passos, esperado, obtido, impacto.  
**Data:** 19/12/2026  
**Ambiente:** produção de prática — https://automationexercise.com/  
**Navegador:** Chromium

---

## BUG-01 — Descrição do produto ausente na pesquisa e nos detalhes

| Campo | Valor |
|---|---|
| Severidade | Alta |
| Prioridade | Alta |
| Requisito | REQ-02 |
| Status | Aberto |
| Casos | CT-PES-01, CT-PES-02 |

**Pré-condição:** catálogo disponível.

**Passos**

1. Acessar `/products`
2. Pesquisar `top`
3. Abrir **View Product** do Blue Top

**Esperado:** resultados e detalhes apresentam nome, preço e descrição.

**Obtido:** a listagem mostra nome e preço. A página de detalhes mostra nome, categoria, preço, disponibilidade, condição e marca. Não há descrição do produto.

**Impacto:** o requisito de pesquisa e visualização não é atendido por completo. O cliente não recebe informação suficiente para decidir a compra.

**Evidência:** `docs/evidencias/product-details-blue-top.png`

---

## BUG-02 — Pedido confirmado com quantidade 0 e total Rs. 0

| Campo | Valor |
|---|---|
| Severidade | Crítica |
| Prioridade | Crítica |
| Requisito | REQ-03, REQ-04 |
| Status | Aberto |
| Casos | CT-CAR-04, CT-CHK-04 |

**Pré-condição:** usuário autenticado; carrinho vazio.

**Passos**

1. Abrir `/product_details/1`
2. Informar quantidade `0`
3. Clicar em **Add to cart**
4. Abrir o carrinho e seguir até o pagamento
5. Confirmar o pedido

**Esperado:** quantidade mínima 1; checkout bloqueado para total zero.

**Obtido:** o sistema exibe **Added!**, grava quantidade 0, permite **Place Order** e confirma o pedido em `/payment_done/0`. A fatura registra valor 0.

**Impacto:** pedido inconsistente, estoque e faturamento sem integridade. Em produção, isso quebra a regra básica de venda.

---

## BUG-03 — Pagamento aceito com dados inválidos

| Campo | Valor |
|---|---|
| Severidade | Crítica |
| Prioridade | Crítica |
| Requisito | REQ-04 |
| Status | Aberto |
| Casos | CT-CHK-03 |

**Pré-condição:** usuário autenticado na página `/payment`.

**Passos**

1. Preencher nome no cartão
2. Informar número `abcd`
3. Informar CVC `1`
4. Informar validade `13` / `2020`
5. Clicar em **Pay and Confirm Order**

**Esperado:** pagamento recusado e pedido não confirmado.

**Obtido:** o sistema exibe **Order Placed!** e **Congratulations! Your order has been confirmed!**

**Impacto:** a confirmação de compra não depende de pagamento válido. O requisito de solicitar informações de pagamento fica apenas visual.

---

## BUG-04 — Senha de 1 caractere é aceita

| Campo | Valor |
|---|---|
| Severidade | Alta |
| Prioridade | Alta |
| Requisito | REQ-01 |
| Status | Aberto |
| Casos | CT-REG-04 |

**Pré-condição:** e-mail ainda não cadastrado.

**Passos**

1. Criar conta com senha `1`
2. Autenticar com essa senha

**Esperado:** senha trivial recusada, com mensagem de regra mínima.

**Obtido:** API retornou `User created!` e o login retornou `User exists!`.

**Impacto:** contas frágeis e risco de acesso indevido.

---

## BUG-05 — Página de erro com DEBUG ativo em `/logout`

| Campo | Valor |
|---|---|
| Severidade | Crítica |
| Prioridade | Crítica |
| Requisito | Segurança / operação |
| Status | Aberto |
| Casos | EXP-01 |

**Pré-condição:** usuário não autenticado.

**Passos**

1. Acessar https://automationexercise.com/logout

**Esperado:** redirecionamento seguro para login ou home, sem detalhe interno.

**Obtido:** página `KeyError at /logout`, `Exception Value: 'user_id'`, `DEBUG = True`, stack trace, versão do Django, caminhos do servidor e configurações da aplicação.

**Impacto:** exposição de informação interna. Em produção, isso é bloqueante.

**Evidência:** `docs/evidencias/logout-debug-keyerror.png`

---

## BUG-06 — Fatura disponível sem autenticação

| Campo | Valor |
|---|---|
| Severidade | Alta |
| Prioridade | Alta |
| Requisito | REQ-04 |
| Status | Aberto |
| Casos | EXP-02 |

**Pré-condição:** existir um pedido confirmado.

**Passos**

1. Sem login, acessar `/download_invoice/500`

**Esperado:** fatura disponível apenas para o dono do pedido.

**Obtido:** o arquivo é baixado com o texto `Hi , Your total purchase amount is 500. Thank you`. O nome do cliente vem vazio.

**Impacto:** falha de autorização e fatura incompleta.

---

## BUG-07 — Pesquisa sem resultado não informa o usuário

| Campo | Valor |
|---|---|
| Severidade | Média |
| Prioridade | Média |
| Requisito | REQ-02 |
| Status | Aberto |
| Casos | CT-PES-03 |

**Passos**

1. Pesquisar `xyzabc123nomatch`

**Esperado:** mensagem clara de nenhum produto encontrado.

**Obtido:** título **Searched Products** e área vazia.

**Impacto:** o usuário não sabe se a pesquisa falhou ou se não há itens.

---

## BUG-08 — Checkout e pagamento acessíveis por URL sem login

| Campo | Valor |
|---|---|
| Severidade | Alta |
| Prioridade | Alta |
| Requisito | REQ-04 |
| Status | Aberto |
| Casos | CT-CHK-02, exploração |

**Passos**

1. Sem autenticar, acessar `/checkout`
2. Sem autenticar, acessar `/payment`

**Esperado:** redirecionamento para login.

**Obtido:** `/checkout` abre com endereços vazios e botão **Place Order**. `/payment` abre o formulário de cartão. O botão do carrinho bloqueia o visitante, mas a URL direta não.

**Impacto:** controle de acesso inconsistente.

---

## BUG-09 — API devolve dados cadastrais sem autenticação

| Campo | Valor |
|---|---|
| Severidade | Alta |
| Prioridade | Alta |
| Requisito | REQ-01 / privacidade |
| Status | Aberto |
| Casos | EXP-03 |

**Passos**

1. Chamar `GET /api/getUserDetailByEmail?email=<email cadastrado>` sem token

**Esperado:** acesso negado sem autenticação.

**Obtido:** a API retorna id, nome, e-mail, nascimento e endereço.

**Impacto:** exposição de dado pessoal.

---

## BUG-10 — Produto inexistente abre página comprável

| Campo | Valor |
|---|---|
| Severidade | Média |
| Prioridade | Média |
| Requisito | REQ-02, REQ-03 |
| Status | Aberto |

**Passos**

1. Acessar `/product_details/999`

**Esperado:** página 404 ou mensagem de produto não encontrado.

**Obtido:** HTTP 200, nome vazio, **Availability: In Stock** e botão **Add to cart**.

**Impacto:** o usuário pode tentar comprar um item inexistente.

---

## BUG-11 — Anúncio em tela cheia interrompe a jornada

| Campo | Valor |
|---|---|
| Severidade | Média |
| Prioridade | Média |
| Requisito | Jornada de compra |
| Status | Aberto |

**Passos**

1. Na home, clicar em **Products**
2. No checkout, clicar em **Place Order**

**Esperado:** navegação direta para a próxima tela do fluxo.

**Obtido:** anúncio `#google_vignette` cobriu a página e impediu o clique.

**Impacto:** risco de abandono e instabilidade da automação.

---

## BUG-12 — Contratos HTTP da API inconsistentes

| Campo | Valor |
|---|---|
| Severidade | Média |
| Prioridade | Baixa |
| Requisito | API |
| Status | Aberto |

**Obtido:** erros de negócio como parâmetro ausente (`responseCode 400`) e usuário inexistente (`responseCode 404`) voltam com HTTP 200. O `Content-Type` observado foi `text/html`.

**Impacto:** clientes HTTP e monitores tratam erro como sucesso.

---

## Melhorias recomendadas

1. Exibir descrição do produto na listagem e nos detalhes.
2. Validar quantidade mínima 1 no cliente e no servidor.
3. Validar cartão, CVC e validade antes de confirmar o pedido.
4. Impedir checkout com carrinho vazio ou total zero.
5. Desligar `DEBUG` e tratar logout sem sessão.
6. Exigir autenticação para fatura, checkout, pagamento e consulta de usuário.
7. Mostrar estado vazio na pesquisa.
8. Atualizar a lista de ano de nascimento e incluir o Brasil.
9. Reduzir anúncios nas etapas de compra.
10. Alinhar HTTP status e `Content-Type` das APIs.
11. Informar regras de senha no cadastro.
12. Gerar fatura com nome do cliente, itens e identificação do pedido.

## Priorização sugerida para correção

1. BUG-02, BUG-03, BUG-05
2. BUG-06, BUG-08, BUG-09, BUG-04, BUG-01
3. BUG-07, BUG-10, BUG-11, BUG-12
