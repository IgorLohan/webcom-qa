# Casos de Teste Manuais — WebCom

**Técnica de escrita:** casos procedurais (pré-condição, passos, resultado esperado).  
**Regra da atividade:** 4 casos por requisito.  
**Automação:** os casos marcados com **[AUTO]** estão implementados em Cypress.

Massa padrão, quando aplicável:

- Nome: QA Senior WebCom
- Senha: Test@1234
- Produto A: Blue Top — Rs. 500 — `/product_details/1`
- Produto B: Men Tshirt — Rs. 400 — `/product_details/2`

---

## REQ-01 — Registro de Usuário

### CT-REG-01 — Criar conta com dados válidos [AUTO]

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar que um visitante consegue criar conta e ficar autenticado |
| Prioridade | Alta |
| Pré-condições | Usuário não autenticado; e-mail ainda não cadastrado |

**Passos**

1. Acessar https://automationexercise.com/login
2. Em **New User Signup!**, informar nome e e-mail único
3. Clicar em **Signup**
4. Preencher senha, nome, sobrenome, endereço, país, estado, cidade, CEP e celular
5. Clicar em **Create Account**
6. Clicar em **Continue**

**Resultado esperado**

- A página **Account Created!** é exibida
- Após Continue, o cabeçalho mostra **Logged in as** com o nome informado

---

### CT-REG-02 — Impedir cadastro com e-mail já existente [AUTO]

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar a unicidade do e-mail |
| Prioridade | Alta |
| Pré-condições | Já existe uma conta com o e-mail informado |

**Passos**

1. Acessar https://automationexercise.com/login
2. Em **New User Signup!**, informar um nome qualquer e o e-mail já cadastrado
3. Clicar em **Signup**

**Resultado esperado**

- O sistema permanece no fluxo de cadastro/login
- A mensagem **Email Address already exist!** é exibida
- Nenhuma nova conta é criada

---

### CT-REG-03 — Impedir avanço do cadastro com campos obrigatórios vazios

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar que nome e e-mail são obrigatórios no início do cadastro |
| Prioridade | Alta |
| Pré-condições | Usuário não autenticado, na página de login |

**Passos**

1. Acessar https://automationexercise.com/login
2. Deixar vazios os campos **Name** e **Email Address** de **New User Signup!**
3. Clicar em **Signup**

**Resultado esperado**

- O formulário não é enviado
- O usuário permanece em `/login`
- O navegador sinaliza o preenchimento obrigatório

---

### CT-REG-04 — Recusar senha fraca no cadastro

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar se o sistema impede senha trivial |
| Prioridade | Alta |
| Pré-condições | E-mail ainda não cadastrado |

**Passos**

1. Iniciar o cadastro com nome e e-mail válidos
2. Preencher os demais campos obrigatórios
3. Informar a senha `1`
4. Clicar em **Create Account**
5. Tentar autenticar com o mesmo e-mail e a senha `1`

**Resultado esperado**

- O cadastro é recusado
- O sistema informa a regra mínima de senha
- Não é possível autenticar com senha de 1 caractere

---

## REQ-02 — Pesquisa e Visualização de Produtos

### CT-PES-01 — Pesquisar produto existente [AUTO]

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar a pesquisa por termo existente |
| Prioridade | Alta |
| Pré-condições | Página de produtos disponível |

**Passos**

1. Acessar https://automationexercise.com/products
2. Digitar `top` na barra **Search Product**
3. Clicar no botão de pesquisa

**Resultado esperado**

- O título **Searched Products** é exibido
- Há pelo menos um produto relacionado ao termo
- Cada resultado mostra nome e preço
- A descrição do produto também deve estar disponível, conforme o requisito

---

### CT-PES-02 — Visualizar detalhes de um produto selecionado [AUTO]

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar a página de detalhes do produto |
| Prioridade | Alta |
| Pré-condições | Pesquisa por `top` já realizada |

**Passos**

1. Na lista de resultados, clicar em **View Product** do primeiro item
2. Observar as informações da página de detalhes

**Resultado esperado**

- A URL contém `/product_details/`
- São exibidos nome, preço e descrição
- Também estão visíveis disponibilidade, condição, marca, quantidade e **Add to cart**

---

### CT-PES-03 — Pesquisar termo sem correspondência

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar o comportamento da pesquisa sem resultado |
| Prioridade | Média |
| Pré-condições | Página de produtos disponível |

**Passos**

1. Acessar https://automationexercise.com/products
2. Pesquisar o termo `xyzabc123nomatch`

**Resultado esperado**

- Nenhum produto é listado
- O sistema informa claramente que não há resultados para o termo

---

### CT-PES-04 — Pesquisar com o campo vazio

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar a pesquisa sem termo |
| Prioridade | Média |
| Pré-condições | Página de produtos disponível |

**Passos**

1. Acessar https://automationexercise.com/products
2. Deixar a barra de pesquisa vazia
3. Clicar no botão de pesquisa

**Resultado esperado**

- O sistema não quebra
- A lista **All Products** permanece disponível, ou o sistema solicita um termo de pesquisa

---

## REQ-03 — Adição de Itens ao Carrinho de Compras

### CT-CAR-01 — Adicionar produto ao carrinho a partir dos detalhes [AUTO]

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar a inclusão de um item no carrinho |
| Prioridade | Alta |
| Pré-condições | Carrinho vazio; página de detalhes do Blue Top aberta |

**Passos**

1. Acessar https://automationexercise.com/product_details/1
2. Manter a quantidade `1`
3. Clicar em **Add to cart**
4. Clicar em **View Cart**

**Resultado esperado**

- A mensagem **Your product has been added to cart.** é exibida
- O carrinho mostra Blue Top, preço Rs. 500, quantidade 1 e total Rs. 500

---

### CT-CAR-02 — Adicionar quantidade maior que 1 [AUTO]

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar quantidade e cálculo do total |
| Prioridade | Alta |
| Pré-condições | Carrinho vazio |

**Passos**

1. Acessar https://automationexercise.com/product_details/2
2. Alterar a quantidade para `2`
3. Clicar em **Add to cart**
4. Abrir o carrinho

**Resultado esperado**

- Men Tshirt aparece com quantidade 2
- O total do item é Rs. 800

---

### CT-CAR-03 — Remover item do carrinho

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar a exclusão de um item já adicionado |
| Prioridade | Média |
| Pré-condições | Carrinho com pelo menos um item |

**Passos**

1. Abrir https://automationexercise.com/view_cart
2. Clicar no ícone de exclusão do item
3. Observar o carrinho

**Resultado esperado**

- O item deixa de ser exibido
- Se não restar item, a mensagem **Cart is empty!** é apresentada

---

### CT-CAR-04 — Impedir inclusão com quantidade zero

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar o limite inferior da quantidade |
| Prioridade | Alta |
| Pré-condições | Página de detalhes do Blue Top aberta; carrinho vazio |

**Passos**

1. Acessar https://automationexercise.com/product_details/1
2. Alterar a quantidade para `0`
3. Clicar em **Add to cart**
4. Abrir o carrinho

**Resultado esperado**

- O sistema recusa a quantidade 0
- Nenhum item com quantidade 0 ou total Rs. 0 é incluído no carrinho

---

## REQ-04 — Finalização da Compra

### CT-CHK-01 — Finalizar compra com usuário autenticado [AUTO]

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar o fluxo completo de checkout até a confirmação |
| Prioridade | Alta |
| Pré-condições | Usuário autenticado; endereço cadastrado; carrinho com Blue Top quantidade 1 |

**Passos**

1. Abrir o carrinho e clicar em **Proceed To Checkout**
2. Conferir endereço de entrega, endereço de cobrança e revisão do pedido
3. Clicar em **Place Order**
4. Preencher nome no cartão, número, CVC, mês e ano
5. Clicar em **Pay and Confirm Order**

**Resultado esperado**

- O checkout solicita endereço e pagamento
- A página **Order Placed!** é exibida
- A mensagem **Congratulations! Your order has been confirmed!** é apresentada
- A opção **Download Invoice** fica disponível

---

### CT-CHK-02 — Bloquear checkout de visitante [AUTO]

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar que a finalização exige autenticação |
| Prioridade | Alta |
| Pré-condições | Usuário não autenticado; carrinho com pelo menos um item |

**Passos**

1. Adicionar um produto ao carrinho
2. Abrir o carrinho
3. Clicar em **Proceed To Checkout**

**Resultado esperado**

- O sistema não abre o pagamento
- É exibido o aviso **Register / Login account to proceed on checkout.**
- O usuário permanece no carrinho até autenticar

---

### CT-CHK-03 — Recusar pagamento com dados inválidos

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar a consistência mínima dos dados de pagamento |
| Prioridade | Alta |
| Pré-condições | Usuário autenticado; checkout iniciado; página de pagamento aberta |

**Passos**

1. Informar nome no cartão
2. Informar número do cartão `abcd`
3. Informar CVC `1`
4. Informar mês `13` e ano `2020`
5. Clicar em **Pay and Confirm Order**

**Resultado esperado**

- O pedido não é confirmado
- O sistema informa que os dados de pagamento são inválidos
- A página **Order Placed!** não é exibida

---

### CT-CHK-04 — Impedir finalização de pedido com total zero

| Campo | Conteúdo |
|---|---|
| Objetivo | Validar que um pedido inconsistente não pode ser confirmado |
| Prioridade | Alta |
| Pré-condições | Usuário autenticado |

**Passos**

1. Adicionar Blue Top com quantidade `0`, se o sistema permitir
2. Abrir o carrinho e seguir para o checkout
3. Tentar **Place Order** e confirmar o pagamento

**Resultado esperado**

- O sistema impede checkout com quantidade 0 ou total Rs. 0
- Nenhum pedido é confirmado
- Nenhuma fatura com valor 0 é gerada
