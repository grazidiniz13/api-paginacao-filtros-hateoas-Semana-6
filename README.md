# API de Produtos com Paginação, Ordenação, Filtros e HATEOAS

API REST em Node.js com Express para demonstrar paginação (`page` e `limit`, com limite máximo de 100 itens por página), ordenação dinâmica (`sort` e `order`), filtros exatos (`categoria` e `ativo`), filtros de intervalo (`minPrice` e `maxPrice`), metadados de paginação (`data` e `meta`) e links de navegação HATEOAS (`first`, `prev`, `next` e `last`).

## Estrutura do projeto

- `src/server.js` — Inicialização do servidor HTTP.
- `src/app.js` — Configuração da aplicação Express e registo das rotas.
- `src/routes/produtosRoutes.js` — Implementação do endpoint `GET /produtos` com filtros, ordenação, paginação e HATEOAS.
- `package.json` — Dependências e scripts do projeto (`npm run dev`).

## Como executar

1. Instale as dependências:
   ```bash
   npm install
   ```
   Uma API nunca deve retornar todos os registros do banco de dados de uma vez (como um SELECT * sem limite) porque volumes grandes podem esgotar a memória RAM do servidor causando Out of Memory e queda da aplicação, sobrecarregar o processamento na serialização dos dados e saturar a rede e o banco de dados com respostas lentas e pesadas; ao mesmo tempo, um padrão consistente de metadados de paginação (totalItems, itemsPerPage, currentPage, totalPages e links de navegação) facilita muito a vida do desenvolvedor frontend, pois permite construir componentes de paginação genéricos e previsíveis, controlar estados de navegação sem montar URLs manualmente e exibir informações confiáveis ao usuário final.
