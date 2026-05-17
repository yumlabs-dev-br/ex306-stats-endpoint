const express = require('express');
const app = express();
app.use(express.json());

// Sistema de vendas existente
const pedidos = [
  { id: 1, produtoId: 1, valor: 3500, status: 'concluido', data: '2024-11-10' },
  { id: 2, produtoId: 2, valor: 150, status: 'concluido', data: '2024-11-11' },
  { id: 3, produtoId: 1, valor: 3500, status: 'concluido', data: '2024-11-12' },
  { id: 4, produtoId: 3, valor: 800, status: 'cancelado', data: '2024-11-13' },
  { id: 5, produtoId: 2, valor: 150, status: 'concluido', data: '2024-11-14' },
  { id: 6, produtoId: 1, valor: 3500, status: 'concluido', data: '2024-11-15' },
];
const produtos = [
  { id: 1, nome: 'Notebook' }, { id: 2, nome: 'Mouse' }, { id: 3, nome: 'Mesa' },
];

app.get('/pedidos', (req, res) => res.json(pedidos));

// TODO: implementar GET /stats retornando:
// - totalPedidos: número total de pedidos concluídos
// - receitaTotal: soma dos valores de pedidos concluídos
// - ticketMedio: receitaTotal / totalPedidos
// - topProdutos: [{produtoId, nome, quantidade, receita}] top 3 por receita
// - pedidosPorDia: [{data, total}] dos últimos 7 dias

app.listen(3000);
