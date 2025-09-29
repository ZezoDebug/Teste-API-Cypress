describe("Funcionalidade: Usuários", () => {

    // Teste-19 | All users
    it("DADO que eu quero listar todos os usuários, QUANDO der GET /users, ENTÃO retornará 200 e um array.", () => {
        cy.request("GET", "https://fakestoreapi.com/users").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("array");
        });
    });

    // Teste-20 | Specific user
    it("DADO que eu quero pegar um usuário especifico, QUANDO der GET /users/2, ENTÃO retornará 200 e um objeto.", () => {
        cy.request("GET", "https://fakestoreapi.com/users/2").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("object");
        });
    });
})