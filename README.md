[readme.md](https://github.com/user-attachments/files/36070146/readme.md)[Uploading rea# API REST — Paginação, Ordenação, Filtros e HATEOAS

API REST desenvolvida em **Node.js** e **Express** (utilizando ES Modules) e organizada em `src/server.js`, `src/app.js` e `src/routes/produtosRoutes.js` para expor o recurso `/produtos` com paginação (`page` e `limit`, aplicando limite máximo defensivo de `100` itens por página), ordenação dinâmica (`sort` e `order`), filtros exatos (`categoria` e `ativo`), filtros de faixa de preço (`minPrice` e `maxPrice`), metadados padronizados (`data` e `meta`) e links de navegação HATEOAS (`first`, `prev`, `next` e `last`).

## Estrutura do projeto

- `src/server.js` — Inicialização do servidor HTTP.
- `src/app.js` — Configuração da aplicação Express e registro das rotas.
- `src/routes/produtosRoutes.js` — Implementação do endpoint `GET /produtos` com filtros, ordenação, paginação e HATEOAS.
- `package.json` — Dependências e scripts do projeto (`npm run dev`).

## Como rodar

```bash
git clone https://github.com/grazidiniz13/api-paginacao-filtros-hateoas-Semana-6.git
cd api-paginacao-filtros-hateoas-Semana-6
npm install
npm run dev
```

A API ficará disponível em `http://localhost:3000`.

## Endpoints

### `GET /produtos`

**Query params:**
- `page` (padrão: `1`) e `limit` (padrão: `10`, máx.: `100`)
- `sort` (ex.: `preco`) e `order` (`asc` ou `desc`)
- `categoria` (ex.: `eletronicos`) e `ativo` (`true` ou `false`)
- `minPrice` e `maxPrice` (ex.: `minPrice=100&maxPrice=500`)

**Exemplos de requisição:**
```http
GET /produtos?page=1&limit=3
GET /produtos?categoria=eletronicos&ativo=true&sort=preco&order=desc
GET /produtos?minPrice=100&maxPrice=500
GET /produtos?page=1&limit=10&sort=preco&order=desc&categoria=eletronicos&ativo=true&minPrice=100&maxPrice=500
```

**Exemplo de resposta:**
```json
{
  "data": [
    {
      "id": 1,
      "nome": "Produto Exemplo",
      "preco": 250,
      "categoria": "eletronicos",
      "ativo": true
    }
  ],
  "meta": {
    "totalItems": 150,
    "itemsPerPage": 10,
    "currentPage": 1,
    "totalPages": 15,
    "links": {
      "next": "/produtos?page=2&limit=10",
      "prev": null,
      "first": "/produtos?page=1&limit=10",
      "last": "/produtos?page=15&limit=10"
    }
  }
}
```

## Reflexão (Parte 4)

### Por que uma API nunca deve retornar todos os registros do banco de dados de uma vez (`SELECT *` sem `LIMIT`)?
Retornar todos os registros de uma só vez pode esgotar a memória RAM do servidor ou da aplicação (provocando *Out of Memory* e queda do processo), sobrecarregar o banco de dados com leituras pesadas e saturar a rede e a serialização JSON com respostas gigantescas, tornando a API lenta, instável e vulnerável a travamentos em grandes volumes de dados.

### Como um padrão consistente de metadados de paginação ajuda no frontend?
Um contrato previsível em `meta` (`totalItems`, `itemsPerPage`, `currentPage`, `totalPages` e links de navegação) permite criar componentes de paginação genéricos e reutilizáveis, saber exatamente quantas páginas existem, habilitar ou desabilitar botões de anterior e próxima com segurança e navegar entre páginas sem montar URLs manualmente ou depender de regras improvisadas.

## Autores
- Grazielli Dinizdme.md…]()
