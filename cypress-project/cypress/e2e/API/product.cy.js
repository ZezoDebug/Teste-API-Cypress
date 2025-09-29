describe("Funcionalidade: Produtos", () => {

    // Teste-1 | All products
    it("DADO que eu quero listar todos os produtos, QUANDO der GET /products, ENTÃO retornará 200 e um array.", () => {
        cy.request("GET", "https://fakestoreapi.com/products").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("array");
        });
    });

    // Teste-2 | Product limitation
    it("DADO que eu quero listar 5 produtos, QUANDO der GET /products?limit=5, ENTÃO retornará 200 e um array.", () => {
        cy.request("GET", "https://fakestoreapi.com/products?limit=5").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("array");
        });
    });

    // Teste-3 | Descendig order
    it("DADO que eu quero em ordem decrescente os produtos, QUANDO der GET /products?sort=desc, ENTÃO retornará 200 e um array.", () => {
        cy.request("GET", "https://fakestoreapi.com/products?sort=desc").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("array");
        });
    });

    // Teste-4 | Combination of parameters
    it("DADO que eu quero listar 3 produtos em ordem decrescente, QUANDO der GET /products?limit=3&sort=desc, ENTÃO retornará 200 e um array.", () => {
        cy.request("GET", "https://fakestoreapi.com/products?limit=3&sort=desc").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("array");
        });
    });

    // Teste-5 | Specific product
    it("DADO que eu quero pegar um produto especifico, QUANDO der GET /products/12, ENTÃO retornará 200 e um objeto.", () => {
        cy.request("GET", "https://fakestoreapi.com/products/12").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("object");
        });
    });

    // Teste-6 | Invalid ID - BUG
    it("DADO que eu quero pegar um produto com ID inválido, QUANDO der GET /products/999, ENTÃO retornará 400.", () => {
        cy.request("GET", "https://fakestoreapi.com/products/12").then((response) => {
            expect(response.status).to.eq(400);
            expect(response.body).to.be.an("object");
        });
    });

    // Teste-7 | ID with invalid format - BUG
    it("DADO que eu quero pegar um produto com ID de formato inválido, QUANDO der GET /products/abc, ENTÃO retornará 400.", () => {
        cy.request("GET", "https://fakestoreapi.com/products/12").then((response) => {
            expect(response.status).to.eq(400);
            expect(response.body).to.be.an("object");
        });
    });

    // Teste-8 | All categories
    it("DADO que eu quero listar todas as categorias, QUANDO der GET /products/categories, ENTÃO retornará 200 e um array.", () => {
        cy.request("GET", "https://fakestoreapi.com/products/categories").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("array");
        });
    });

    // Teste-9 | Specific category
    it("DADO que eu quero pegar uma categoria especifica , QUANDO der GET /products/category/electronics, ENTÃO retornará 200 e um array.", () => {
        cy.request("GET", "https://fakestoreapi.com/products/category/electronics").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("array");
        });
    });

    // Teste-10 | Invalid category - BUG
        it("DADO que eu quero pegar uma categoria inválida, QUANDO der GET /products/category/automobiles, ENTÃO retornará 400.", () => {
        cy.request("GET", "https://fakestoreapi.com/products/category/automobiles").then((response) => {
            expect(response.status).to.eq(400);
            expect(response.body).to.be.an("object");
        });
    });

    // Teste-11 | New product
    it("DADO que quero cadastrar um novo produto, QUANDO eu enviar um payload válido, ENTÂO o produto será adicionado", () => {
    const newProduct = {
        "title": "string",
        "price": 0.1,
        "description": "string",
        "category": "string",
        "image": "http://example.com"
    };
        cy.request("POST", "https://fakestoreapi.com/products", newProduct).then((response) => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property('id')
        })
    });

    // Teste-12 | New product response - BUG
    it("DADO que eu quero consultar o produto criado, QUANDO der GET /products/21, ENTÃO retornará 200 e um objeto.", () => {
        cy.request("GET", "https://fakestoreapi.com/products/21").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("object");
        });
    });

    //Teste-13 | New incorrect product - BUG
    it("DADO que quero cadastrar um novo produto com dados incorretos, QUANDO eu enviar um payload inválido, ENTÃO o produto ira retornar 400.", () => {
    const newProduct = {
        "title": "test",
        "price": "noventa e nove",
        "description": "test",
        "category": "teste",
        "image": "http://example.com"
    };
        cy.request("POST", "https://fakestoreapi.com/products", newProduct).then((response) => {
            expect(response.status).to.eq(400)
            expect(response.body).to.have.property('id')
        })
    });

    // Teste-14 | Product update
    it("DADO que quero atualizar um produto, QUANDO eu enviar um payload válido, ENTÃO o produto ira retornar 200.", () => {
    const updateProduct = {
        "title": "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive",
        "price": 999.99,
        "description": "Expand your PS4 gaming experience, Play anywhere Fast and easy, setup Sleek design with high capacity, 3-year manufacturer's limited warranty",
        "category": "electronics",
        "image": "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png",
        "rating": {
            "rate": 4.8,
            "count": 400
        }
    };
        cy.request("PUT", "https://fakestoreapi.com/products/12", updateProduct).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('id')
        })
    });

    // Teste-15 | Product Delete
    it("DADO que eu quero deletar um produto especifico, QUANDO der DELETE /products/20, ENTÃO retornará 200 e um objeto do produto deletado.", () => {
        cy.request("DELETE", "https://fakestoreapi.com/products/20").then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.be.an("object");
        });
    });
})