describe('Requisito: Pesquisa e Visualização de Produtos', () => {
  it('CT-PES-01 - deve pesquisar produto existente e exibir nome e preço', () => {
    cy.visitar('/products')
    cy.contains('All Products').should('be.visible')
    cy.get('#search_product').type('top')
    cy.get('#submit_search').click()

    cy.contains('Searched Products').should('be.visible')
    cy.get('.features_items .productinfo p').should('have.length.at.least', 1)
    cy.contains('.productinfo p', 'Blue Top').should('be.visible')
    cy.contains('.productinfo h2', 'Rs. 500').should('be.visible')
  })

  it('CT-PES-02 - deve abrir os detalhes do produto selecionado', () => {
    cy.visitar('/products?search=top')
    cy.contains('Searched Products').should('be.visible')
    cy.contains('a', 'View Product').first().click()

    cy.url().should('include', '/product_details/')
    cy.get('.product-information h2').should('not.be.empty')
    cy.get('.product-information span span').invoke('text').should('match', /Rs\.\s*\d+/)
    cy.contains('Availability:').should('be.visible')
    cy.contains('Condition:').should('be.visible')
    cy.contains('Brand:').should('be.visible')
    cy.contains('button', 'Add to cart').should('be.visible')
  })
})
