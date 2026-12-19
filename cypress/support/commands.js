const parseBody = (body) => {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body)
    } catch (erro) {
      return body
    }
  }
  return body
}

Cypress.Commands.add('visitar', (path = '/') => {
  cy.visit(path, {
    failOnStatusCode: false,
    onBeforeLoad(win) {
      const originalOpen = win.open
      win.open = () => null
      win.__originalOpen = originalOpen
    },
  })
})

Cypress.Commands.add('preencherCadastroCompleto', (usuario) => {
  cy.get('[data-qa="signup-name"]').clear().type(usuario.nome)
  cy.get('[data-qa="signup-email"]').clear().type(usuario.email)
  cy.get('[data-qa="signup-button"]').click()

  cy.contains('Enter Account Information').should('be.visible')
  cy.get('#id_gender1').check()
  cy.get('[data-qa="password"]').type(usuario.senha)
  cy.get('[data-qa="days"]').select('10')
  cy.get('[data-qa="months"]').select('5')
  cy.get('[data-qa="years"]').select('1995')
  cy.get('[data-qa="first_name"]').type(usuario.primeiroNome)
  cy.get('[data-qa="last_name"]').type(usuario.sobrenome)
  cy.get('[data-qa="address"]').type(usuario.endereco)
  cy.get('[data-qa="country"]').select('India')
  cy.get('[data-qa="state"]').type(usuario.estado)
  cy.get('[data-qa="city"]').type(usuario.cidade)
  cy.get('[data-qa="zipcode"]').type(usuario.cep)
  cy.get('[data-qa="mobile_number"]').type(usuario.celular)
  cy.get('[data-qa="create-account"]').click()
})

Cypress.Commands.add('login', (email, senha) => {
  cy.visitar('/login')
  cy.get('[data-qa="login-email"]').clear().type(email)
  cy.get('[data-qa="login-password"]').clear().type(senha)
  cy.get('[data-qa="login-button"]').click()
})

Cypress.Commands.add('criarContaApi', (usuario) => {
  return cy.request({
    method: 'POST',
    url: '/api/createAccount',
    form: true,
    body: {
      name: usuario.nome,
      email: usuario.email,
      password: usuario.senha,
      title: 'Mr',
      birth_date: '10',
      birth_month: '5',
      birth_year: '1995',
      firstname: usuario.primeiroNome,
      lastname: usuario.sobrenome,
      company: 'QA',
      address1: usuario.endereco,
      address2: '',
      country: 'India',
      zipcode: usuario.cep,
      state: usuario.estado,
      city: usuario.cidade,
      mobile_number: usuario.celular,
    },
  }).then((resposta) => {
    resposta.body = parseBody(resposta.body)
    return resposta
  })
})

Cypress.Commands.add('excluirContaApi', (email, senha) => {
  return cy.request({
    method: 'DELETE',
    url: '/api/deleteAccount',
    form: true,
    failOnStatusCode: false,
    body: {
      email,
      password: senha,
    },
  })
})

Cypress.Commands.add('adicionarProdutoDetalhe', (idProduto, quantidade = 1) => {
  cy.visitar(`/product_details/${idProduto}`)
  cy.get('#quantity').clear().type(String(quantidade))
  cy.contains('button', 'Add to cart').click()
  cy.contains('Your product has been added to cart.').should('be.visible')
})
