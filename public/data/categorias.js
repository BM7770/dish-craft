// Categorias e subcategorias do app, e como cada uma busca receitas em cada fonte:
//   mdb: categorias da API TheMealDB      kw: palavras (inglês) que filtram as receitas da TheMealDB
//   wb:  "Recipes using X" no Wikibooks   wbc: categorias inteiras do Wikibooks
//   q:   termos de busca para Spoonacular e Edamam (precisam de chave, em Ajustes)
// A categoria principal junta tudo o que está nas suas subcategorias.
window.CATEGORIAS = [
  {
    id: 'carnes', nome: 'Carnes', foto: 'https://www.themealdb.com/images/media/meals/vussxq1511882648.jpg', mdb: ['Beef', 'Pork', 'Lamb', 'Goat'], wb: ['meat'],
    subs: [
      { id: 'bovina', nome: 'Carne bovina', mdb: ['Beef'], wb: ['beef', 'ground beef', 'veal'], q: ['beef', 'steak', 'ground beef'] },
      { id: 'suina', nome: 'Carne suína', mdb: ['Pork'], wb: ['pork', 'bacon', 'ham', 'sausage'], q: ['pork', 'ham', 'sausage'] },
      { id: 'cordeiro', nome: 'Cordeiro e cabrito', mdb: ['Lamb', 'Goat'], wb: ['lamb', 'goat'], q: ['lamb', 'goat'] },
    ],
  },
  {
    id: 'aves', nome: 'Aves', foto: 'https://www.themealdb.com/images/media/meals/nlxald1764112200.jpg', mdb: ['Chicken'],
    subs: [
      { id: 'frango', nome: 'Frango', mdb: ['Chicken'], wb: ['chicken', 'chicken breast', 'chicken thigh'], q: ['chicken', 'chicken breast', 'chicken thighs'] },
      { id: 'peru-pato', nome: 'Peru e pato', mdb: ['Chicken'], kw: ['turkey', 'duck'], wb: ['turkey', 'duck'], q: ['turkey', 'duck'] },
    ],
  },
  {
    id: 'peixes', nome: 'Peixes e frutos do mar', foto: 'https://www.themealdb.com/images/media/meals/1549542994.jpg', mdb: ['Seafood'],
    subs: [
      { id: 'peixes', nome: 'Peixes', mdb: ['Seafood'], kw: ['fish', 'salmon', 'tuna', 'cod', 'haddock', 'trout', 'mackerel', 'sardine', 'bass', 'tilapia', 'kedgeree'], wb: ['fish', 'salmon', 'tuna'], q: ['fish', 'salmon', 'tuna', 'tilapia'] },
      { id: 'frutos-do-mar', nome: 'Camarão e frutos do mar', mdb: ['Seafood'], kw: ['prawn', 'shrimp', 'crab', 'mussel', 'clam', 'squid', 'lobster', 'scallop', 'oyster', 'seafood'], wb: ['shrimp', 'crab', 'clam', 'mussel', 'squid'], q: ['shrimp', 'seafood', 'crab', 'mussels'] },
      { id: 'bacalhau', nome: 'Bacalhau', mdb: ['Seafood'], kw: ['cod', 'bacalhau'], wb: ['cod'], q: ['cod', 'salt cod'] },
    ],
  },
  {
    id: 'massas', nome: 'Massas', foto: 'https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg', mdb: ['Pasta'],
    subs: [
      { id: 'macarrao', nome: 'Macarrão', mdb: ['Pasta'], kw: ['spaghetti', 'penne', 'fettuccine', 'linguine', 'pasta', 'macaroni', 'carbonara'], wb: ['pasta'], q: ['pasta', 'spaghetti', 'noodles'] },
      { id: 'lasanha', nome: 'Lasanha e forno', mdb: ['Pasta'], kw: ['lasagn', 'bake'], q: ['lasagna', 'baked pasta'] },
      { id: 'nhoque-risoto', nome: 'Nhoque e risoto', mdb: ['Pasta', 'Vegetarian'], kw: ['gnocchi', 'risotto'], wb: ['gnocchi'], q: ['gnocchi', 'risotto'] },
    ],
  },
  {
    id: 'sobremesas', nome: 'Sobremesas', foto: 'https://www.themealdb.com/images/media/meals/vrspxv1511722107.jpg', mdb: ['Dessert'], wbc: ['Dessert recipes'],
    subs: [
      { id: 'bolos', nome: 'Bolos e tortas', mdb: ['Dessert'], kw: ['cake', 'pie', 'tart', 'brownie', 'cheesecake'], wb: ['cocoa powder', 'cream cheese'], q: ['cake', 'pie', 'cheesecake'] },
      { id: 'doces', nome: 'Docinhos e biscoitos', mdb: ['Dessert'], kw: ['cookie', 'biscuit', 'fudge', 'truffle', 'flapjack', 'chocolate'], wb: ['chocolate', 'dark chocolate'], q: ['cookies', 'candy', 'brownies'] },
      { id: 'pudins', nome: 'Pudins e cremes', mdb: ['Dessert'], kw: ['pudding', 'cream', 'custard', 'mousse', 'flan', 'trifle'], q: ['pudding', 'mousse', 'custard'] },
    ],
  },
  {
    id: 'vegetariano', nome: 'Vegetariano e vegano', foto: 'https://www.themealdb.com/images/media/meals/bqx8mc1782684286.jpg', mdb: ['Vegetarian', 'Vegan'],
    subs: [
      { id: 'saladas', nome: 'Saladas', mdb: ['Vegetarian', 'Vegan', 'Side'], kw: ['salad'], wb: ['lettuce', 'cucumber'], q: ['salad'] },
      { id: 'pratos-veg', nome: 'Pratos vegetarianos', mdb: ['Vegetarian'], wbc: ['Vegetarian recipes'], q: ['vegetarian'] },
      { id: 'veganos', nome: 'Veganos', mdb: ['Vegan'], wb: ['tofu', 'chickpea', 'lentil'], q: ['vegan'] },
    ],
  },
  {
    id: 'sopas', nome: 'Sopas e caldos', foto: 'https://www.themealdb.com/images/media/meals/sqpqtp1515365614.jpg', mdb: ['Side', 'Starter', 'Vegetarian', 'Beef', 'Chicken'],
    subs: [
      { id: 'sopas', nome: 'Sopas', mdb: ['Side', 'Starter', 'Vegetarian', 'Beef', 'Chicken'], kw: ['soup', 'broth', 'chowder', 'stew'], wbc: ['Soup recipes'], q: ['soup', 'stew', 'chowder'] },
    ],
  },
  {
    id: 'acompanhamentos', nome: 'Entradas e acompanhamentos', foto: 'https://www.themealdb.com/images/media/meals/j223gc1784579841.jpg', mdb: ['Side', 'Starter'],
    subs: [
      { id: 'entradas', nome: 'Entradas', mdb: ['Starter'], q: ['appetizer', 'dip'] },
      { id: 'acompanhamentos', nome: 'Acompanhamentos', mdb: ['Side'], wb: ['potato', 'rice'], q: ['side dish', 'rice', 'potatoes'] },
    ],
  },
  {
    id: 'cafe', nome: 'Café da manhã e lanches', foto: 'https://www.themealdb.com/images/media/meals/rwuyqx1511383174.jpg', mdb: ['Breakfast'],
    subs: [
      { id: 'cafe-da-manha', nome: 'Café da manhã', mdb: ['Breakfast'], wbc: ['Breakfast recipes'], q: ['breakfast', 'pancakes'] },
      { id: 'lanches', nome: 'Lanches e salgados', mdb: ['Breakfast', 'Starter', 'Miscellaneous'], wb: ['tortilla', 'bread'], q: ['snack', 'sandwich'] },
    ],
  },
];

// Tradução das categorias da API (inglês) para as nossas
window.MDB_PARA_CATEGORIA = {
  Beef: ['carnes', 'bovina'], Pork: ['carnes', 'suina'], Lamb: ['carnes', 'cordeiro'], Goat: ['carnes', 'cordeiro'],
  Chicken: ['aves', 'frango'], Seafood: ['peixes', 'peixes'], Pasta: ['massas', 'macarrao'],
  Dessert: ['sobremesas', 'bolos'], Vegetarian: ['vegetariano', 'pratos-veg'], Vegan: ['vegetariano', 'veganos'],
  Side: ['acompanhamentos', 'acompanhamentos'], Starter: ['acompanhamentos', 'entradas'],
  Breakfast: ['cafe', 'cafe-da-manha'], Miscellaneous: ['cafe', 'lanches'],
};
