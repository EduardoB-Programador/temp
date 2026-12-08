import { Hono } from "hono";


const app = new Hono()
    .get("/", async (c) => {
        return c.text("Funciona!", 200)
    })

export default app
/*
Entidades:
    Livro:
        genero
        autor(es)
        Título
        qntd pag
        edição
        data de lançamnt
        coleção
        classificação
        ISBN
        avaliação
        nacionalidade
        preço
        fisico/ebook

    Pagamento:
        status de aprovação
        insttiç emissora
        insttiç receptora
        emissor
        receptor
        valor_total
        produtos
        data emissão

    Carrinho:
        produtos
        valor total

    Administrador:
        email
        senha
        nome
        informação bancaria

    Usuarios:
        email
        senha
        nome
        carrinho

    Favoritos (lista de desejos):
        usuario
        produtos
*/