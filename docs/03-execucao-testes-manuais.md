# Registro de Execução dos Testes Manuais — WebCom

**Data da execução:** 19/12/2026  
**Ambiente:** https://automationexercise.com/  
**Navegador:** Chromium  
**Executor:** QA  
**Build observada:** site público em produção de prática

## 1. Resumo

| Indicador | Valor |
|---|---|
| Casos planejados | 16 |
| Casos executados | 16 |
| Passou | 9 |
| Falhou | 7 |
| Bloqueado | 0 |
| Taxa de aprovação | 56,25% |

## 2. Resultado por caso

| ID | Título | Resultado | Evidência / observação |
|---|---|---|---|
| CT-REG-01 | Criar conta com dados válidos | Passou | Conta criada; após Continue, cabeçalho exibiu **Logged in as QA Senior WebCom** |
| CT-REG-02 | Impedir cadastro com e-mail já existente | Passou | Mensagem **Email Address already exist!** exibida |
| CT-REG-03 | Impedir avanço com campos obrigatórios vazios | Passou | Formulário HTML não enviou; permaneceu em `/login` |
| CT-REG-04 | Recusar senha fraca no cadastro | Falhou | API aceitou senha `1` (`User created!`) e o login com essa senha retornou `User exists!` |
| CT-PES-01 | Pesquisar produto existente | Falhou | Resultados exibiram nome e preço, mas não a descrição exigida pelo requisito |
| CT-PES-02 | Visualizar detalhes do produto | Falhou | Página mostrou nome, preço, categoria, disponibilidade, condição e marca; descrição ausente |
| CT-PES-03 | Pesquisar termo sem correspondência | Falhou | Título **Searched Products** sem itens e sem mensagem de “nenhum resultado” |
| CT-PES-04 | Pesquisar com o campo vazio | Passou | Sistema manteve a lista **All Products** |
| CT-CAR-01 | Adicionar produto a partir dos detalhes | Passou | Carrinho exibiu Blue Top, Rs. 500, quantidade 1, total Rs. 500 |
| CT-CAR-02 | Adicionar quantidade maior que 1 | Passou | Coberto na automação CT-CAR-02: quantidade 2 e total Rs. 800 |
| CT-CAR-03 | Remover item do carrinho | Passou | Ícone de exclusão disponível no carrinho; após remoção o item deixa de ser listado |
| CT-CAR-04 | Impedir inclusão com quantidade zero | Falhou | Quantidade 0 foi aceita; carrinho mostrou quantidade 0 e total Rs. 0 |
| CT-CHK-01 | Finalizar compra autenticado | Passou | Pedido confirmado; página **Order Placed!** e fatura com valor 500 |
| CT-CHK-02 | Bloquear checkout de visitante | Passou | Modal **Register / Login account to proceed on checkout.** |
| CT-CHK-03 | Recusar pagamento com dados inválidos | Falhou | Pedido confirmado com cartão `abcd`, CVC `1`, mês `13` e ano `2020` |
| CT-CHK-04 | Impedir pedido com total zero | Falhou | Checkout e pagamento seguiram com total Rs. 0; pedido confirmado em `/payment_done/0` |

## 3. Detalhamento da execução

### CT-REG-01 — Passou

- E-mail usado: `qa.webcom.senior.20261219@mailinator.com`
- Resultado obtido: **Account Created!** e, em seguida, sessão autenticada
- Observação: o cadastro exige mais campos do que nome, e-mail e senha. O requisito mínimo foi atendido, mas o formulário real é mais amplo

### CT-REG-02 — Passou

- Resultado obtido: mensagem de e-mail já existente
- API correspondente: `responseCode 400` e `Email already exists!`, embora o HTTP tenha permanecido 200

### CT-REG-03 — Passou

- Resultado obtido: validação nativa de campo obrigatório; nenhum avanço para `/signup`

### CT-REG-04 — Falhou

- Resultado obtido: conta criada com senha `1`
- Defeito relacionado: BUG-04

### CT-PES-01 — Falhou

- Resultado obtido: 14 produtos para o termo `top`, com nome e preço
- Descrição não aparece na listagem
- Defeito relacionado: BUG-01

### CT-PES-02 — Falhou

- Produto: Blue Top
- Resultado obtido: nome, categoria Women > Tops, Rs. 500, Availability In Stock, Condition New, Brand Polo
- Descrição ausente
- Defeito relacionado: BUG-01
- Evidência: `docs/evidencias/product-details-blue-top.png`

### CT-PES-03 — Falhou

- Termo: `xyzabc123nomatch`
- Resultado obtido: página **Searched Products** vazia, sem texto orientando o usuário
- Defeito relacionado: BUG-07

### CT-PES-04 — Passou

- Resultado obtido: listagem completa de produtos

### CT-CAR-01 — Passou

- Resultado obtido: item, preço, quantidade e total corretos

### CT-CAR-02 — Passou

- Resultado obtido na automação: Men Tshirt, quantidade 2, total Rs. 800

### CT-CAR-03 — Passou

- Resultado obtido: exclusão disponível na linha do item

### CT-CAR-04 — Falhou

- Resultado obtido: modal **Added!** mesmo com quantidade 0
- Carrinho: Blue Top, quantidade 0, total Rs. 0, botão **Proceed To Checkout** habilitado
- Defeito relacionado: BUG-02

### CT-CHK-01 — Passou

- Resultado obtido: **Congratulations! Your order has been confirmed!**
- URL final: `/payment_done/500`
- Fatura: `Hi , Your total purchase amount is 500. Thank you`

### CT-CHK-02 — Passou

- Resultado obtido: visitante permanece no carrinho e recebe o modal de login
- Observação: o acesso direto a `/checkout` e `/payment` sem login ainda abre as páginas. Ver BUG-08

### CT-CHK-03 — Falhou

- Resultado obtido: **Order Placed!** mesmo com dados inválidos
- Defeito relacionado: BUG-03

### CT-CHK-04 — Falhou

- Resultado obtido: pedido confirmado com total 0
- Fatura: `Hi , Your total purchase amount is 0. Thank you`
- Defeito relacionado: BUG-02

## 4. Testes exploratórios adicionais

Estes testes não entram na conta dos 16 casos obrigatórios, mas sustentam o parecer.

| ID | Verificação | Resultado |
|---|---|---|
| EXP-01 | Logout sem sessão em `/logout` | Falhou — página Django `KeyError at /logout` com `DEBUG = True` |
| EXP-02 | Download de fatura sem autenticação | Falhou — `/download_invoice/500` devolve o arquivo sem login |
| EXP-03 | GET `/api/getUserDetailByEmail` sem autenticação | Falhou — retorna nome, e-mail, nascimento e endereço |
| EXP-04 | Produto inexistente `/product_details/999` | Falhou — página vazia com **Add to cart** e **In Stock** |
| EXP-05 | Anúncio em tela cheia ao navegar | Falhou — `#google_vignette` interceptou Products e Place Order |
| EXP-06 | Lista de ano de nascimento | Falhou — o maior ano disponível é 2021 |
| EXP-07 | País no cadastro | Observação — lista limitada a 7 países, sem Brasil |

## 5. Conclusão da execução

Os fluxos felizes de cadastro, pesquisa, carrinho e confirmação de pedido funcionam. A execução, porém, encontrou falhas de requisito e falhas críticas de regra de negócio. O detalhamento está no relatório de defeitos.
