describe('Requisito: Finalização da Compra', () => {
  const senha = 'Test@1234'

  it('CT-CHK-01 - deve finalizar a compra de um usuário autenticado e exibir confirmação', () => {
    const email = `qa.chk01.${Date.now()}@mailinator.com`

    cy.fixture('usuario').then((usuario) => {
      cy.criarContaApi({ ...usuario, email })
      cy.login(email, senha)
      cy.contains(`Logged in as ${usuario.nome}`).should('be.visible')

      cy.adicionarProdutoDetalhe(1, 1)
      cy.contains('View Cart').click()
      cy.contains('Proceed To Checkout').click()

      cy.url().should('include', '/checkout')
      cy.contains('Address Details').should('be.visible')
      cy.contains('Your delivery address').should('be.visible')
      cy.contains('Review Your Order').should('be.visible')
      cy.contains('Blue Top').should('be.visible')
      cy.get('textarea[name="message"]').type('Pedido de teste QA')
      cy.contains('Place Order').click()

      cy.url().should('include', '/payment')
      cy.get('[data-qa="name-on-card"]').type(usuario.nome)
      cy.get('[data-qa="card-number"]').type('4111111111111111')
      cy.get('[data-qa="cvc"]').type('311')
      cy.get('[data-qa="expiry-month"]').type('12')
      cy.get('[data-qa="expiry-year"]').type('2030')
      cy.get('[data-qa="pay-button"]').click()

      cy.contains('Order Placed!').should('be.visible')
      cy.contains('Congratulations! Your order has been confirmed!').should('be.visible')
      cy.contains('Download Invoice').should('be.visible')
    })

    cy.excluirContaApi(email, senha)
  })

  it('CT-CHK-02 - deve bloquear o checkout de visitante e solicitar login', () => {
    cy.adicionarProdutoDetalhe(2, 1)
    cy.contains('View Cart').click()
    cy.contains('Proceed To Checkout').click()

    cy.contains('Register / Login account to proceed on checkout.').should('be.visible')
    cy.contains('Register / Login').should('be.visible')
    cy.url().should('include', '/view_cart')
  })
})
