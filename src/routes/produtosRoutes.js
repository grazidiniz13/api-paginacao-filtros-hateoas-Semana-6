import { Router } from "express";

const router = Router();

const produtos = [
  { id: 1, nome: "Notebook Pro", categoria: "eletronicos", preco: 4500, ativo: true },
  { id: 2, nome: "Mouse Gamer", categoria: "eletronicos", preco: 180, ativo: true },
  { id: 3, nome: "Teclado Mecânico", categoria: "eletronicos", preco: 350, ativo: true },
  { id: 4, nome: "Monitor 24", categoria: "eletronicos", preco: 1100, ativo: false },
  { id: 5, nome: "Cadeira Ergonômica", categoria: "moveis", preco: 1350, ativo: true },
  { id: 6, nome: "Mesa Escritório", categoria: "moveis", preco: 890, ativo: true },
  { id: 7, nome: "Luminária LED", categoria: "moveis", preco: 120, ativo: true },
  { id: 8, nome: "Estante Livros", categoria: "moveis", preco: 420, ativo: false },
  { id: 9, nome: "Fone Bluetooth", categoria: "eletronicos", preco: 290, ativo: true },
  { id: 10, nome: "Webcam HD", categoria: "eletronicos", preco: 240, ativo: true },
  { id: 11, nome: "Suporte Notebook", categoria: "moveis", preco: 95, ativo: true },
  { id: 12, nome: "Cafeteira Elétrica", categoria: "casa", preco: 260, ativo: true }
];

function montarUrl(req, novaPage, novoLimit) {
  const params = new URLSearchParams();
  params.set("page", String(novaPage));
  params.set("limit", String(novoLimit));

  if (req.query.sort) params.set("sort", String(req.query.sort));
  if (req.query.order) params.set("order", String(req.query.order));
  if (req.query.categoria) params.set("categoria", String(req.query.categoria));
  if (req.query.ativo !== undefined) params.set("ativo", String(req.query.ativo));
  if (req.query.minPrice !== undefined) params.set("minPrice", String(req.query.minPrice));
  if (req.query.maxPrice !== undefined) params.set("maxPrice", String(req.query.maxPrice));

  return `${req.baseUrl}?${params.toString()}`;
}

router.get("/", (req, res) => {
  let resultado = [...produtos];

  // Filtros exatos
  if (req.query.categoria) {
    const cat = String(req.query.categoria).toLowerCase();
    resultado = resultado.filter((p) => p.categoria.toLowerCase() === cat);
  }

  if (req.query.ativo !== undefined) {
    const ativoBool = String(req.query.ativo).toLowerCase() === "true";
    resultado = resultado.filter((p) => p.ativo === ativoBool);
  }

  // Filtros de intervalo (range)
  if (req.query.minPrice !== undefined && req.query.minPrice !== "") {
    const minPrice = Number(req.query.minPrice);
    if (!Number.isNaN(minPrice)) {
      resultado = resultado.filter((p) => p.preco >= minPrice);
    }
  }

  if (req.query.maxPrice !== undefined && req.query.maxPrice !== "") {
    const maxPrice = Number(req.query.maxPrice);
    if (!Number.isNaN(maxPrice)) {
      resultado = resultado.filter((p) => p.preco <= maxPrice);
    }
  }

  // Ordenação dinâmica
  const camposPermitidos = ["id", "nome", "preco", "categoria"];
  const sortField = camposPermitidos.includes(String(req.query.sort))
    ? String(req.query.sort)
    : "id";
  const orderDir = String(req.query.order).toLowerCase() === "desc" ? -1 : 1;

  resultado.sort((a, b) => {
    if (a[sortField] < b[sortField]) return -1 * orderDir;
    if (a[sortField] > b[sortField]) return 1 * orderDir;
    return 0;
  });

  // Paginação com limite máximo de 100
  const pageRaw = parseInt(req.query.page, 10);
  const limitRaw = parseInt(req.query.limit, 10);

  const itemsPerPage = Number.isNaN(limitRaw) || limitRaw < 1 ? 10 : Math.min(limitRaw, 100);
  const totalItems = resultado.length;
  const totalPages = totalItems === 0 ? 1 : Math.ceil(totalItems / itemsPerPage);
  const currentPage = Number.isNaN(pageRaw) || pageRaw < 1 ? 1 : Math.min(pageRaw, totalPages);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = resultado.slice(startIndex, startIndex + itemsPerPage);

  return res.status(200).json({
    data: paginatedData,
    meta: {
      totalItems,
      itemsPerPage,
      currentPage,
      totalPages,
      links: {
        first: montarUrl(req, 1, itemsPerPage),
        prev: currentPage > 1 ? montarUrl(req, currentPage - 1, itemsPerPage) : null,
        next: currentPage < totalPages ? montarUrl(req, currentPage + 1, itemsPerPage) : null,
        last: montarUrl(req, totalPages, itemsPerPage)
      }
    }
  });
});

export default router;