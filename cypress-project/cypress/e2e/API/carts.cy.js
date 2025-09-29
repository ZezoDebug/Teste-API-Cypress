describe("Funcionalidade: Carrinho", () => {

  // Teste-16 | All Carts
  it("DADO que quero listar todos os carrinho, QUANDO dar GET /carts, ENTÂO retornará 200 e um array", () => {
    cy.request("GET", "https://fakestoreapi.com/carts").then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an("array");
    });
  });

  // Teste-17 | Specific cart
  it("DADO que tenho um carrinho válido, QUANDO eu filtrar por ID específico, ENTÂO recebo os dados do carrinho", () => {
    cy.request("GET", "https://fakestoreapi.com/carts/1").then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property("userId", 1);
      expect(response.body).to.have.property("id", 1);
      expect(response.body).to.have.property("products").and.to.be.an("array");
    });
  });


  //Teste-18 | New cart
  it("DADO que quero cadastrar um novo carrinho, QUANDO eu enviar um payload válido, ENTÂO o carrinho será adicionado", () => {
    const newCart = {
      id: 1,
      userId: 1,
      products: [
        {
          productId: 1,
          quantity: 4,
        },
      ],
    };
    cy.request("POST", "https://fakestoreapi.com/carts", newCart).then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body).to.have.property('products')
    })
  });
});
