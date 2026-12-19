describe('Requisito: Adição de Itens ao Carrinho de Compras', () => {
  beforeEach(() => {
    cy.visitar('/view_cart')
    cy.get('body').then(($body) => {
      if ($body.find('.cart_quantity_delete').length) {
        cy.get('.cart_quantity_delete').each(($el) => {
          cy.wrap($el).click()
        })
      }
    })
  })

  it('CT-CAR-01 - deve adicionar item ao carrinho a partir da página de detalhes', () => {
    cy.adicionarProdutoDetalhe(1, 1)
    cy.contains('View Cart').click()

    cy.url().should('include', '/view_cart')
    cy.contains('Blue Top').should('be.visible')
    cy.get('.cart_price p').should('contain', 'Rs. 500')
    cy.get('.cart_quantity button').should('contain', '1')
    cy.get('.cart_total_price').should('contain', 'Rs. 500')
  })

  it('CT-CAR-02 - deve adicionar quantidade maior que 1 e refletir o total no carrinho', () => {
    cy.adicionarProdutoDetalhe(2, 2)
    cy.contains('View Cart').click()

    cy.contains('Men Tshirt').should('be.visible')
    cy.get('.cart_quantity button').should('contain', '2')
    cy.get('.cart_total_price').should('contain', 'Rs. 800')
  })
})
