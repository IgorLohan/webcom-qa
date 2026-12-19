const parseBody = (body) => (typeof body === 'string' ? JSON.parse(body) : body)

describe('Testes de Backend - APIs do WebCom', () => {
  it('CT-API-01 - GET /api/productsList deve retornar a lista de produtos', () => {
    cy.request('GET', '/api/productsList').then((resposta) => {
      const body = parseBody(resposta.body)
      expect(resposta.status).to.eq(200)
      expect(body.responseCode).to.eq(200)
      expect(body.products).to.be.an('array').and.to.have.length.greaterThan(0)

      const produto = body.products[0]
      expect(produto).to.include.keys('id', 'name', 'price', 'brand', 'category')
      expect(produto.name).to.be.a('string').and.not.be.empty
      expect(produto.price).to.match(/Rs\.\s*\d+/)
    })
  })

  it('CT-API-02 - POST /api/searchProduct deve retornar produtos compatíveis com o termo', () => {
    cy.request({
      method: 'POST',
      url: '/api/searchProduct',
      form: true,
      body: { search_product: 'top' },
    }).then((resposta) => {
      const body = parseBody(resposta.body)
      expect(resposta.status).to.eq(200)
      expect(body.responseCode).to.eq(200)
      expect(body.products).to.be.an('array').and.to.have.length.greaterThan(0)
      expect(body.products.some((produto) => /top/i.test(produto.name))).to.eq(true)
    })
  })

  it('CT-API-03 - POST /api/searchProduct sem parâmetro deve retornar erro de negócio', () => {
    cy.request({
      method: 'POST',
      url: '/api/searchProduct',
      form: true,
      failOnStatusCode: false,
    }).then((resposta) => {
      const body = parseBody(resposta.body)
      expect(body.responseCode).to.eq(400)
      expect(body.message).to.eq(
        'Bad request, search_product parameter is missing in POST request.'
      )
    })
  })
})
