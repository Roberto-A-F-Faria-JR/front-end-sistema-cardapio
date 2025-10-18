export const categorias = ['Entrada', 'Prato Principal', 'Sobremesa', 'Bebida']

export const itens = [
  {
    id: 'i1', nome: 'Bruschetta', descricao: 'Pão italiano com tomate e manjericão', preco: 22.9, categoria: 'Entrada',
    disponivel: true, preparoMin: 10, destaque: true, promocao: null,
    extras: [ { id: 'ex-queijo', nome: 'Queijo extra', preco: 4.0 }, { id: 'ex-pesto', nome: 'Molho pesto', preco: 3.5 } ],
    cozimento: [], restricoesPossiveis: ['Sem lactose', 'Vegetariano']
  },
  {
    id: 'i2', nome: 'Salada Caesar', descricao: 'Alface, frango, croutons e molho caesar', preco: 29.9, categoria: 'Entrada',
    disponivel: true, preparoMin: 12, destaque: false, promocao: { percent: 15 },
    extras: [ { id: 'ex-frango', nome: 'Frango extra', preco: 6.0 }, { id: 'ex-parmesao', nome: 'Parmesão extra', preco: 3.0 } ],
    cozimento: [], restricoesPossiveis: ['Sem glúten']
  },
  {
    id: 'i3', nome: 'Filé ao molho mostarda', descricao: 'Filé mignon com molho de mostarda e arroz', preco: 58.0, categoria: 'Prato Principal',
    disponivel: true, preparoMin: 25, destaque: true, promocao: null,
    extras: [ { id: 'ex-molho', nome: 'Molho extra', preco: 5.0 }, { id: 'ex-bacon', nome: 'Bacon', preco: 6.5 } ],
    cozimento: ['Mal passado', 'Ao ponto', 'Bem passado'], restricoesPossiveis: ['Sem glúten']
  },
  {
    id: 'i4', nome: 'Risoto de cogumelos', descricao: 'Arroz arbóreo com cogumelos e parmesão', preco: 49.5, categoria: 'Prato Principal',
    disponivel: true, preparoMin: 20, destaque: false, promocao: { percent: 10 },
    extras: [ { id: 'ex-parmesao', nome: 'Parmesão extra', preco: 4.0 }, { id: 'ex-azeite', nome: 'Azeite trufado', preco: 7.5 } ],
    cozimento: [], restricoesPossiveis: ['Vegetariano']
  },
  {
    id: 'i5', nome: 'Petit gateau', descricao: 'Bolo de chocolate com sorvete de creme', preco: 26.0, categoria: 'Sobremesa',
    disponivel: true, preparoMin: 15, destaque: false, promocao: null,
    extras: [ { id: 'ex-sorvete', nome: 'Bola extra de sorvete', preco: 5.0 } ],
    cozimento: [], restricoesPossiveis: ['Sem glúten']
  },
  {
    id: 'i6', nome: 'Cheesecake de frutas vermelhas', descricao: 'Clássico americano com calda de frutas', preco: 24.0, categoria: 'Sobremesa',
    disponivel: true, preparoMin: 8, destaque: false, promocao: { percent: 20 },
    extras: [ { id: 'ex-calda', nome: 'Calda extra', preco: 3.0 } ],
    cozimento: [], restricoesPossiveis: ['Sem lactose']
  },
  {
    id: 'i7', nome: 'Suco de laranja', descricao: 'Suco natural', preco: 9.0, categoria: 'Bebida',
    disponivel: true, preparoMin: 5, destaque: false, promocao: null,
    extras: [ { id: 'ex-gelo', nome: 'Gelo extra', preco: 0.0 } ],
    cozimento: [], restricoesPossiveis: ['Sem açúcar']
  },
  {
    id: 'i8', nome: 'Cerveja artesanal', descricao: 'Long neck 330ml', preco: 18.0, categoria: 'Bebida',
    disponivel: true, preparoMin: 2, destaque: false, promocao: null,
    extras: [],
    cozimento: [], restricoesPossiveis: []
  },
]

export const mesaCardapioMap = {
  '1': ['i1', 'i3', 'i7'],
  '2': ['i2', 'i4', 'i8'],
  '3': ['i1', 'i4', 'i5', 'i7'],
}

export const itensPorMesa = (mesaId) => {
  const ids = mesaCardapioMap[mesaId] || []
  return itens.filter((i) => ids.includes(i.id))
}