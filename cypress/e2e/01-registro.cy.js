describe('Requisito: Registro de Usuário', () => {
  const senha = 'Test@1234'

  it('CT-REG-01 - deve criar conta com dados válidos e autenticar o usuário', () => {
    const email = `qa.reg01.${Date.now()}@mailinator.com`

    cy.fixture('usuario').then((usuario) => {
      cy.visitar('/login')
      cy.contains('New User Signup!').should('be.visible')
      cy.preencherCadastroCompleto({ ...usuario, email })
      cy.contains('Account Created!').should('be.visible')
      cy.contains('Congratulations! Your new account has been successfully created!').should('be.visible')
      cy.get('[data-qa="continue-button"]').click()
      cy.contains(`Logged in as ${usuario.nome}`).should('be.visible')
    })

    cy.excluirContaApi(email, senha)
  })

  it('CT-REG-02 - deve impedir cadastro com e-mail já existente', () => {
    const email = `qa.reg02.${Date.now()}@mailinator.com`

    cy.fixture('usuario').then((usuario) => {
      cy.criarContaApi({ ...usuario, email }).then((resposta) => {
        expect(resposta.body.responseCode).to.eq(201)
      })

      cy.visitar('/login')
      cy.get('[data-qa="signup-name"]').type(usuario.nome)
      cy.get('[data-qa="signup-email"]').type(email)
      cy.get('[data-qa="signup-button"]').click()
      cy.contains('Email Address already exist!').should('be.visible')
    })

    cy.excluirContaApi(email, senha)
  })
})
