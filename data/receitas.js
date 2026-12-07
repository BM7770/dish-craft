// Base própria de receitas em português.
// Campos:
//   forno: { temp: °C, modo: 'convencional' | 'ventilado' | 'grill' } ou null
//   passos: { t: texto, min?: minutos do cronômetro, temp?: °C do forno nesse passo }
//   dificuldade: 1 (fácil) a 3 (difícil)
//   img: foto (opcional; sem foto, usa a foto da categoria)
// Para adicionar receitas, basta acrescentar objetos nesta lista.
window.RECEITAS_LOCAIS = [
  // ---------- CARNES ----------
  {
    id: 'l1', titulo: 'Picanha no forno com sal grosso', cat: 'carnes', sub: 'bovina', tempo: 60, porcoes: 6, dificuldade: 1,
    forno: { temp: 220, modo: 'convencional' },
    ingredientes: ['1,2 kg de picanha', '3 colheres (sopa) de sal grosso', '4 dentes de alho', '2 colheres (sopa) de azeite', 'Pimenta-do-reino a gosto'],
    passos: [
      { t: 'Pré-aqueça o forno a 220 °C.', min: 15, temp: 220 },
      { t: 'Faça cortes na gordura em xadrez, tempere com alho amassado, azeite, pimenta e sal grosso.' },
      { t: 'Coloque em uma assadeira com a gordura para cima e cubra com papel-alumínio. Asse.', min: 25, temp: 220 },
      { t: 'Retire o papel-alumínio e deixe dourar.', min: 15, temp: 220 },
      { t: 'Deixe descansar antes de fatiar contra as fibras.', min: 5 },
    ],
  },
  {
    id: 'l2', img: 'https://www.themealdb.com/images/media/meals/ursuup1487348423.jpg', titulo: 'Carne de panela com batatas', cat: 'carnes', sub: 'bovina', tempo: 70, porcoes: 5, dificuldade: 1, forno: null,
    ingredientes: ['1 kg de acém em cubos', '3 batatas em cubos', '2 cenouras em rodelas', '1 cebola picada', '3 dentes de alho', '2 tomates picados', '2 colheres (sopa) de óleo', 'Sal e pimenta a gosto', 'Cheiro-verde a gosto'],
    passos: [
      { t: 'Tempere a carne com sal e pimenta.' },
      { t: 'Na panela de pressão, doure a carne no óleo em porções.', min: 10 },
      { t: 'Junte cebola, alho e tomate e refogue.', min: 3 },
      { t: 'Cubra com água, tampe e cozinhe após pegar pressão.', min: 35 },
      { t: 'Tire a pressão, junte batata e cenoura e cozinhe sem pressão até ficarem macias.', min: 15 },
      { t: 'Finalize com cheiro-verde.' },
    ],
  },
  {
    id: 'l3', img: 'https://www.themealdb.com/images/media/meals/svprys1511176755.jpg', titulo: 'Strogonoff de carne', cat: 'carnes', sub: 'bovina', tempo: 35, porcoes: 4, dificuldade: 1, forno: null,
    ingredientes: ['600 g de filé mignon em tiras', '1 cebola picada', '2 dentes de alho', '200 g de champignon', '2 colheres (sopa) de ketchup', '1 colher (sopa) de mostarda', '1 caixa de creme de leite', '2 colheres (sopa) de manteiga', 'Sal a gosto'],
    passos: [
      { t: 'Doure a carne na manteiga em fogo alto, em porções.', min: 6 },
      { t: 'Refogue cebola e alho na mesma panela.', min: 3 },
      { t: 'Volte a carne, junte champignon, ketchup e mostarda.', min: 5 },
      { t: 'Desligue o fogo e misture o creme de leite. Acerte o sal.' },
    ],
  },
  {
    id: 'l4', img: 'https://www.themealdb.com/images/media/meals/w36ets1764362474.jpg', titulo: 'Lombo suíno assado com laranja', cat: 'carnes', sub: 'suina', tempo: 90, porcoes: 6, dificuldade: 2,
    forno: { temp: 200, modo: 'convencional' },
    ingredientes: ['1,5 kg de lombo suíno', 'Suco de 3 laranjas', '4 dentes de alho', '1 cebola', '2 folhas de louro', '2 colheres (sopa) de mel', 'Sal e pimenta a gosto'],
    passos: [
      { t: 'Bata laranja, alho, cebola, sal e pimenta e marine o lombo com o louro (de preferência de um dia para o outro).' },
      { t: 'Pré-aqueça o forno a 200 °C.', min: 15, temp: 200 },
      { t: 'Asse coberto com papel-alumínio.', min: 50, temp: 200 },
      { t: 'Descubra, pincele o mel e asse até dourar, regando com o caldo.', min: 20, temp: 200 },
    ],
  },
  {
    id: 'l5', titulo: 'Costelinha de porco barbecue', cat: 'carnes', sub: 'suina', tempo: 150, porcoes: 4, dificuldade: 2,
    forno: { temp: 160, modo: 'convencional' },
    ingredientes: ['1,5 kg de costelinha suína', '1 xícara de molho barbecue', '1 colher (sopa) de páprica defumada', '1 colher (sopa) de açúcar mascavo', '3 dentes de alho', 'Sal a gosto'],
    passos: [
      { t: 'Tempere a costela com páprica, açúcar mascavo, alho e sal.' },
      { t: 'Pré-aqueça o forno a 160 °C.', min: 15, temp: 160 },
      { t: 'Embrulhe bem em papel-alumínio e asse lentamente.', min: 120, temp: 160 },
      { t: 'Abra, pincele o barbecue e aumente o forno para gratinar.', min: 15, temp: 220 },
    ],
  },
  {
    id: 'l6', img: 'https://www.themealdb.com/images/media/meals/vy6k391780090969.jpg', titulo: 'Pernil de cordeiro com alecrim', cat: 'carnes', sub: 'cordeiro', tempo: 180, porcoes: 6, dificuldade: 3,
    forno: { temp: 170, modo: 'convencional' },
    ingredientes: ['1 pernil de cordeiro (cerca de 2 kg)', '4 ramos de alecrim', '6 dentes de alho', '1 xícara de vinho branco', '4 colheres (sopa) de azeite', 'Sal e pimenta a gosto'],
    passos: [
      { t: 'Faça furos no pernil e recheie com alho e alecrim. Tempere com sal, pimenta, azeite e vinho. Deixe marinar.' },
      { t: 'Pré-aqueça o forno a 170 °C.', min: 15, temp: 170 },
      { t: 'Asse coberto, regando de vez em quando.', min: 120, temp: 170 },
      { t: 'Descubra e doure.', min: 30, temp: 200 },
    ],
  },

  // ---------- AVES ----------
  {
    id: 'l7', img: 'https://www.themealdb.com/images/media/meals/nlxald1764112200.jpg', titulo: 'Frango assado com batatas', cat: 'aves', sub: 'frango', tempo: 90, porcoes: 4, dificuldade: 1,
    forno: { temp: 200, modo: 'convencional' },
    ingredientes: ['1 frango inteiro', '6 batatas', '1 limão', '4 dentes de alho', '1 colher (sopa) de páprica', '3 colheres (sopa) de azeite', 'Sal e pimenta a gosto'],
    passos: [
      { t: 'Tempere o frango com limão, alho, páprica, sal, pimenta e azeite.' },
      { t: 'Pré-aqueça o forno a 200 °C.', min: 15, temp: 200 },
      { t: 'Coloque na assadeira com as batatas ao redor, cubra com papel-alumínio e asse.', min: 45, temp: 200 },
      { t: 'Retire o papel-alumínio e deixe dourar.', min: 25, temp: 200 },
    ],
  },
  {
    id: 'l8', titulo: 'Fricassê de frango', cat: 'aves', sub: 'frango', tempo: 50, porcoes: 6, dificuldade: 1,
    forno: { temp: 200, modo: 'grill' },
    ingredientes: ['500 g de peito de frango cozido e desfiado', '1 lata de milho', '1 caixa de creme de leite', '200 g de requeijão', '1 cebola', '2 dentes de alho', '100 g de muçarela', 'Batata palha a gosto'],
    passos: [
      { t: 'Refogue cebola e alho, junte o frango e o milho.', min: 5 },
      { t: 'Desligue e misture creme de leite e requeijão.' },
      { t: 'Coloque em um refratário, cubra com muçarela e leve ao forno para gratinar.', min: 15, temp: 200 },
      { t: 'Sirva com batata palha por cima.' },
    ],
  },
  {
    id: 'l9', titulo: 'Coxinha de frango', cat: 'cafe', sub: 'lanches', tempo: 90, porcoes: 30, dificuldade: 3, forno: null,
    ingredientes: ['2 xícaras de caldo de frango', '2 xícaras de farinha de trigo', '1 colher (sopa) de manteiga', '400 g de frango cozido e desfiado', '1 cebola', '100 g de requeijão', '2 ovos batidos', 'Farinha de rosca', 'Óleo para fritar'],
    passos: [
      { t: 'Refogue o frango com cebola e misture o requeijão. Reserve.', min: 5 },
      { t: 'Ferva o caldo com a manteiga, junte a farinha de uma vez e mexa até desgrudar da panela.', min: 5 },
      { t: 'Deixe a massa amornar e sove até ficar lisa.', min: 10 },
      { t: 'Modele as coxinhas com o recheio, passe no ovo e na farinha de rosca.' },
      { t: 'Frite em óleo a 180 °C até dourar (cerca de 3 minutos por leva).', min: 3 },
    ],
  },
  {
    id: 'l10', titulo: 'Peru natalino', cat: 'aves', sub: 'peru-pato', tempo: 210, porcoes: 10, dificuldade: 3,
    forno: { temp: 180, modo: 'convencional' },
    ingredientes: ['1 peru de 4 kg temperado', '200 g de manteiga', '1 xícara de vinho branco', '2 laranjas', 'Ervas frescas a gosto'],
    passos: [
      { t: 'Pré-aqueça o forno a 180 °C.', min: 15, temp: 180 },
      { t: 'Espalhe manteiga sob a pele, regue com vinho e suco de laranja. Cubra com papel-alumínio e asse.', min: 150, temp: 180 },
      { t: 'Descubra e doure, regando com o caldo.', min: 40, temp: 200 },
    ],
  },

  // ---------- PEIXES ----------
  {
    id: 'l11', img: 'https://www.themealdb.com/images/media/meals/njj1681763297231.jpg', titulo: 'Bacalhau à Gomes de Sá', cat: 'peixes', sub: 'bacalhau', tempo: 60, porcoes: 4, dificuldade: 2,
    forno: { temp: 200, modo: 'convencional' },
    ingredientes: ['600 g de bacalhau dessalgado', '500 g de batata', '2 cebolas em rodelas', '4 dentes de alho', '1/2 xícara de azeite', '3 ovos cozidos', 'Azeitonas pretas', 'Salsinha a gosto'],
    passos: [
      { t: 'Cozinhe o bacalhau por alguns minutos e desfie em lascas.', min: 5 },
      { t: 'Cozinhe as batatas em rodelas até ficarem al dente.', min: 12 },
      { t: 'Doure cebola e alho no azeite e junte o bacalhau.', min: 5 },
      { t: 'Monte no refratário com as batatas e leve ao forno.', min: 15, temp: 200 },
      { t: 'Decore com ovos, azeitonas e salsinha.' },
    ],
  },
  {
    id: 'l12', titulo: 'Moqueca de peixe', cat: 'peixes', sub: 'peixes', tempo: 50, porcoes: 4, dificuldade: 2, forno: null,
    ingredientes: ['1 kg de postas de peixe branco', 'Suco de 1 limão', '1 cebola em rodelas', '2 tomates em rodelas', '1 pimentão em rodelas', '200 ml de leite de coco', '2 colheres (sopa) de azeite de dendê', 'Coentro a gosto', 'Sal a gosto'],
    passos: [
      { t: 'Tempere o peixe com limão e sal e deixe descansar.', min: 15 },
      { t: 'Na panela, faça camadas de cebola, tomate, pimentão e peixe.' },
      { t: 'Regue com leite de coco e dendê, tampe e cozinhe em fogo médio.', min: 20 },
      { t: 'Finalize com coentro.' },
    ],
  },
  {
    id: 'l13', img: 'https://www.themealdb.com/images/media/meals/1548772327.jpg', titulo: 'Salmão assado com ervas', cat: 'peixes', sub: 'peixes', tempo: 30, porcoes: 2, dificuldade: 1,
    forno: { temp: 200, modo: 'convencional' },
    ingredientes: ['2 filés de salmão', '1 limão', '2 colheres (sopa) de manteiga', 'Dill ou salsinha a gosto', 'Sal e pimenta a gosto'],
    passos: [
      { t: 'Pré-aqueça o forno a 200 °C.', min: 12, temp: 200 },
      { t: 'Tempere o salmão, coloque manteiga e ervas por cima.' },
      { t: 'Asse até o salmão ficar opaco por dentro.', min: 15, temp: 200 },
    ],
  },
  {
    id: 'l14', titulo: 'Camarão na moranga', cat: 'peixes', sub: 'frutos-do-mar', tempo: 90, porcoes: 6, dificuldade: 3,
    forno: { temp: 180, modo: 'convencional' },
    ingredientes: ['1 abóbora moranga', '600 g de camarão limpo', '1 cebola', '3 dentes de alho', '2 tomates', '1 caixa de creme de leite', '200 g de requeijão', 'Coentro ou salsinha a gosto'],
    passos: [
      { t: 'Embrulhe a moranga em papel-alumínio e asse até ficar macia.', min: 50, temp: 180 },
      { t: 'Refogue cebola, alho e tomate, junte o camarão.', min: 4 },
      { t: 'Junte o creme de leite e desligue.' },
      { t: 'Retire a tampa e as sementes da moranga, passe requeijão por dentro, coloque o camarão e volte ao forno.', min: 10, temp: 180 },
    ],
  },
  {
    id: 'l15', img: 'https://www.themealdb.com/images/media/meals/n7h5zs1765318909.jpg', titulo: 'Bobó de camarão', cat: 'peixes', sub: 'frutos-do-mar', tempo: 60, porcoes: 5, dificuldade: 2, forno: null,
    ingredientes: ['500 g de mandioca', '500 g de camarão', '1 cebola', '2 tomates', '200 ml de leite de coco', '2 colheres (sopa) de azeite de dendê', 'Coentro a gosto'],
    passos: [
      { t: 'Cozinhe a mandioca até ficar bem macia e bata com parte da água.', min: 25 },
      { t: 'Refogue cebola e tomate, junte o camarão.', min: 4 },
      { t: 'Misture o creme de mandioca, o leite de coco e o dendê.', min: 5 },
      { t: 'Finalize com coentro.' },
    ],
  },

  // ---------- MASSAS ----------
  {
    id: 'l16', img: 'https://www.themealdb.com/images/media/meals/wtsvxx1511296896.jpg', titulo: 'Lasanha à bolonhesa', cat: 'massas', sub: 'lasanha', tempo: 80, porcoes: 8, dificuldade: 2,
    forno: { temp: 180, modo: 'convencional' },
    ingredientes: ['500 g de massa de lasanha', '500 g de carne moída', '1 sachê de molho de tomate', '1 cebola', '2 dentes de alho', '400 g de muçarela', '300 g de presunto', '100 g de queijo parmesão ralado', '1 litro de molho branco'],
    passos: [
      { t: 'Refogue cebola e alho, junte a carne e o molho de tomate.', min: 20 },
      { t: 'Pré-aqueça o forno a 180 °C.', min: 15, temp: 180 },
      { t: 'Monte camadas: molho, massa, presunto, muçarela, molho branco. Termine com parmesão.' },
      { t: 'Cubra com papel-alumínio e asse.', min: 30, temp: 180 },
      { t: 'Descubra e gratine.', min: 10, temp: 220 },
    ],
  },
  {
    id: 'l17', titulo: 'Macarrão alho e óleo', cat: 'massas', sub: 'macarrao', tempo: 20, porcoes: 3, dificuldade: 1, forno: null,
    ingredientes: ['300 g de espaguete', '6 dentes de alho fatiados', '1/2 xícara de azeite', 'Salsinha a gosto', 'Pimenta calabresa a gosto', 'Sal a gosto'],
    passos: [
      { t: 'Cozinhe o espaguete em água fervente com sal.', min: 9 },
      { t: 'Doure o alho no azeite em fogo baixo, sem queimar.', min: 3 },
      { t: 'Misture a massa ao alho, junte salsinha e pimenta.' },
    ],
  },
  {
    id: 'l18', img: 'https://www.themealdb.com/images/media/meals/llcbn01574260722.jpg', titulo: 'Espaguete à carbonara', cat: 'massas', sub: 'macarrao', tempo: 25, porcoes: 3, dificuldade: 2, forno: null,
    ingredientes: ['300 g de espaguete', '150 g de bacon ou pancetta', '3 gemas', '1 ovo', '80 g de queijo parmesão ralado', 'Pimenta-do-reino a gosto'],
    passos: [
      { t: 'Cozinhe a massa em água com sal.', min: 9 },
      { t: 'Frite o bacon até ficar crocante.', min: 6 },
      { t: 'Misture gemas, ovo, queijo e pimenta.' },
      { t: 'Fora do fogo, junte massa, bacon e creme de ovos, mexendo rápido com um pouco da água do cozimento.' },
    ],
  },
  {
    id: 'l19', titulo: 'Nhoque de batata ao sugo', cat: 'massas', sub: 'nhoque-risoto', tempo: 70, porcoes: 4, dificuldade: 2, forno: null,
    ingredientes: ['1 kg de batata', '1 ovo', '1 1/2 xícara de farinha de trigo', '1 colher (sopa) de manteiga', 'Sal a gosto', '500 ml de molho de tomate', 'Queijo parmesão ralado'],
    passos: [
      { t: 'Cozinhe as batatas com casca até ficarem macias.', min: 25 },
      { t: 'Descasque, esprema e misture ovo, manteiga, sal e farinha até desgrudar das mãos.' },
      { t: 'Faça rolinhos, corte os nhoques e cozinhe em água fervente até subirem.', min: 3 },
      { t: 'Sirva com molho de tomate e parmesão.' },
    ],
  },
  {
    id: 'l20', titulo: 'Risoto de cogumelos', cat: 'massas', sub: 'nhoque-risoto', tempo: 40, porcoes: 4, dificuldade: 2, forno: null,
    ingredientes: ['2 xícaras de arroz arbóreo', '300 g de cogumelos', '1 cebola picada', '1/2 xícara de vinho branco', '1,5 litro de caldo de legumes quente', '2 colheres (sopa) de manteiga', '60 g de queijo parmesão ralado'],
    passos: [
      { t: 'Salteie os cogumelos na manteiga e reserve.', min: 5 },
      { t: 'Refogue a cebola, junte o arroz e o vinho.', min: 3 },
      { t: 'Vá juntando o caldo aos poucos, mexendo sempre.', min: 18 },
      { t: 'Junte os cogumelos, manteiga e parmesão. Descanse tampado.', min: 2 },
    ],
  },

  // ---------- SOBREMESAS ----------
  {
    id: 'l21', img: 'https://www.themealdb.com/images/media/meals/h68o161782679437.jpg', titulo: 'Bolo de cenoura com cobertura de chocolate', cat: 'sobremesas', sub: 'bolos', tempo: 60, porcoes: 12, dificuldade: 1,
    forno: { temp: 180, modo: 'convencional' },
    ingredientes: ['3 cenouras médias', '4 ovos', '1 xícara de óleo', '2 xícaras de açúcar', '2 1/2 xícaras de farinha de trigo', '1 colher (sopa) de fermento em pó', '1 lata de leite condensado', '2 colheres (sopa) de chocolate em pó', '1 colher (sopa) de manteiga'],
    passos: [
      { t: 'Pré-aqueça o forno a 180 °C e unte uma forma.', min: 15, temp: 180 },
      { t: 'Bata no liquidificador cenoura, ovos e óleo. Misture açúcar, farinha e, por último, o fermento.' },
      { t: 'Asse até o palito sair limpo.', min: 40, temp: 180 },
      { t: 'Cobertura: cozinhe leite condensado, chocolate e manteiga até engrossar e espalhe no bolo.', min: 8 },
    ],
  },
  {
    id: 'l22', img: 'https://www.themealdb.com/images/media/meals/0s80wo1764374393.jpg', titulo: 'Pudim de leite condensado', cat: 'sobremesas', sub: 'pudins', tempo: 120, porcoes: 10, dificuldade: 2,
    forno: { temp: 180, modo: 'convencional' },
    ingredientes: ['1 lata de leite condensado', '2 medidas (da lata) de leite', '3 ovos', '1 xícara de açúcar (calda)'],
    passos: [
      { t: 'Derreta o açúcar até virar caramelo e forre a forma de pudim.', min: 8 },
      { t: 'Bata leite condensado, leite e ovos no liquidificador.' },
      { t: 'Pré-aqueça o forno a 180 °C.', min: 15, temp: 180 },
      { t: 'Asse em banho-maria até firmar.', min: 60, temp: 180 },
      { t: 'Leve à geladeira por pelo menos 4 horas antes de desenformar.', min: 240 },
    ],
  },
  {
    id: 'l23', titulo: 'Brigadeiro', cat: 'sobremesas', sub: 'doces', tempo: 25, porcoes: 25, dificuldade: 1, forno: null,
    ingredientes: ['1 lata de leite condensado', '2 colheres (sopa) de chocolate em pó', '1 colher (sopa) de manteiga', 'Granulado a gosto'],
    passos: [
      { t: 'Cozinhe leite condensado, chocolate e manteiga em fogo baixo, mexendo, até desgrudar do fundo.', min: 10 },
      { t: 'Deixe esfriar.', min: 30 },
      { t: 'Enrole e passe no granulado.' },
    ],
  },
  {
    id: 'l24', img: 'https://www.themealdb.com/images/media/meals/gkcdpl1764441325.jpg', titulo: 'Mousse de maracujá', cat: 'sobremesas', sub: 'pudins', tempo: 15, porcoes: 6, dificuldade: 1, forno: null,
    ingredientes: ['1 lata de leite condensado', '1 caixa de creme de leite', '1 xícara de suco concentrado de maracujá', 'Polpa de 1 maracujá para decorar'],
    passos: [
      { t: 'Bata leite condensado, creme de leite e suco no liquidificador.', min: 3 },
      { t: 'Coloque em taças e leve à geladeira.', min: 180 },
      { t: 'Decore com a polpa de maracujá.' },
    ],
  },
  {
    id: 'l25', img: 'https://www.themealdb.com/images/media/meals/yypvst1511386427.jpg', titulo: 'Brownie de chocolate', cat: 'sobremesas', sub: 'bolos', tempo: 45, porcoes: 12, dificuldade: 1,
    forno: { temp: 180, modo: 'convencional' },
    ingredientes: ['200 g de chocolate meio amargo', '150 g de manteiga', '1 1/2 xícara de açúcar', '3 ovos', '3/4 xícara de farinha de trigo', '1/4 xícara de cacau em pó'],
    passos: [
      { t: 'Pré-aqueça o forno a 180 °C.', min: 12, temp: 180 },
      { t: 'Derreta chocolate e manteiga. Misture açúcar, ovos e, por fim, farinha e cacau.' },
      { t: 'Asse até a casquinha formar e o centro continuar úmido.', min: 25, temp: 180 },
    ],
  },

  {
    id: 'l33', titulo: 'Bolo de fubá', cat: 'sobremesas', sub: 'bolos', tempo: 55, porcoes: 12, dificuldade: 1,
    forno: { temp: 180, modo: 'convencional' },
    ingredientes: ['3 ovos', '2 xícaras (chá) de açúcar', '2 xícaras (chá) de fubá', '3 colheres (sopa) de farinha de trigo', '1 xícara (chá) de leite', '1/2 xícara (chá) de óleo', '1 colher (sopa) de fermento em pó', 'Manteiga e fubá para untar a forma'],
    passos: [
      { t: 'Pré-aqueça o forno a 180 °C. Unte com manteiga uma forma com furo no meio (cerca de 24 cm) e polvilhe fubá.', min: 15, temp: 180 },
      { t: 'No liquidificador, bata os ovos, o açúcar, o leite e o óleo até ficar homogêneo.', min: 2 },
      { t: 'Acrescente o fubá e a farinha de trigo e bata só até misturar.' },
      { t: 'Desligue o liquidificador e misture o fermento com uma colher.' },
      { t: 'Despeje na forma e asse até dourar e o palito sair limpo.', min: 40, temp: 180 },
      { t: 'Espere amornar antes de desenformar.', min: 15 },
    ],
  },

  // ---------- VEGETARIANO / SOPAS / ACOMPANHAMENTOS ----------
  {
    id: 'l26', titulo: 'Salada de grão-de-bico', cat: 'vegetariano', sub: 'saladas', tempo: 15, porcoes: 4, dificuldade: 1, forno: null,
    ingredientes: ['2 xícaras de grão-de-bico cozido', '1 pepino', '2 tomates', '1/2 cebola roxa', 'Salsinha a gosto', 'Suco de 1 limão', '3 colheres (sopa) de azeite', 'Sal a gosto'],
    passos: [{ t: 'Pique tudo, misture e tempere com limão, azeite e sal.' }],
  },
  {
    id: 'l27', titulo: 'Escondidinho de abóbora com lentilha', cat: 'vegetariano', sub: 'veganos', tempo: 60, porcoes: 5, dificuldade: 2,
    forno: { temp: 200, modo: 'convencional' },
    ingredientes: ['800 g de abóbora cabotiá', '2 xícaras de lentilha cozida', '1 cebola', '2 dentes de alho', '2 tomates', '2 colheres (sopa) de azeite', 'Sal e cominho a gosto'],
    passos: [
      { t: 'Cozinhe a abóbora e amasse com azeite e sal.', min: 20 },
      { t: 'Refogue cebola, alho, tomate e lentilha com cominho.', min: 10 },
      { t: 'Monte no refratário: lentilha embaixo, purê em cima. Asse para dourar.', min: 20, temp: 200 },
    ],
  },
  {
    id: 'l28', titulo: 'Caldo verde', cat: 'sopas', sub: 'sopas', tempo: 40, porcoes: 5, dificuldade: 1, forno: null,
    ingredientes: ['1 kg de batata', '1 maço de couve em tiras finas', '1 linguiça calabresa', '1 cebola', '2 dentes de alho', '2 colheres (sopa) de azeite', 'Sal a gosto'],
    passos: [
      { t: 'Cozinhe as batatas com cebola e alho em 2 litros de água.', min: 20 },
      { t: 'Bata no liquidificador e volte à panela.' },
      { t: 'Doure a calabresa em rodelas e junte ao caldo com a couve.', min: 5 },
      { t: 'Regue com azeite e sirva.' },
    ],
  },
  {
    id: 'l29', img: 'https://www.themealdb.com/images/media/meals/6vi2cv1763075785.jpg', titulo: 'Sopa de legumes', cat: 'sopas', sub: 'sopas', tempo: 40, porcoes: 6, dificuldade: 1, forno: null,
    ingredientes: ['2 batatas', '2 cenouras', '1 chuchu', '1 abobrinha', '1 cebola', '2 dentes de alho', '1/2 xícara de macarrão para sopa', 'Sal e cheiro-verde a gosto'],
    passos: [
      { t: 'Refogue cebola e alho, junte os legumes em cubos e cubra com água.', min: 20 },
      { t: 'Junte o macarrão e cozinhe.', min: 8 },
      { t: 'Finalize com cheiro-verde.' },
    ],
  },
  {
    id: 'l30', titulo: 'Farofa de bacon', cat: 'acompanhamentos', sub: 'acompanhamentos', tempo: 20, porcoes: 6, dificuldade: 1, forno: null,
    ingredientes: ['200 g de bacon', '1 cebola', '2 colheres (sopa) de manteiga', '2 xícaras de farinha de mandioca', 'Cheiro-verde a gosto'],
    passos: [
      { t: 'Frite o bacon até ficar crocante.', min: 7 },
      { t: 'Junte manteiga e cebola e refogue.', min: 3 },
      { t: 'Acrescente a farinha aos poucos e toste mexendo.', min: 5 },
    ],
  },
  {
    id: 'l31', img: 'https://www.themealdb.com/images/media/meals/sl7cr91782588539.jpg', titulo: 'Pão de queijo', cat: 'cafe', sub: 'lanches', tempo: 50, porcoes: 30, dificuldade: 2,
    forno: { temp: 180, modo: 'convencional' },
    ingredientes: ['500 g de polvilho azedo', '1 xícara de leite', '1/2 xícara de óleo', '2 ovos', '200 g de queijo meia cura ralado', '1 colher (chá) de sal'],
    passos: [
      { t: 'Ferva leite, óleo e sal e escalde o polvilho. Misture e deixe amornar.' },
      { t: 'Junte ovos e queijo e sove até ficar homogêneo.' },
      { t: 'Pré-aqueça o forno a 180 °C.', min: 15, temp: 180 },
      { t: 'Faça bolinhas e asse até dourar.', min: 25, temp: 180 },
    ],
  },
  {
    id: 'l32', img: 'https://www.themealdb.com/images/media/meals/sywswr1511383814.jpg', titulo: 'Panqueca americana', cat: 'cafe', sub: 'cafe-da-manha', tempo: 20, porcoes: 4, dificuldade: 1, forno: null,
    ingredientes: ['1 1/2 xícara de farinha de trigo', '1 colher (sopa) de açúcar', '1 colher (sopa) de fermento em pó', '1 1/4 xícara de leite', '1 ovo', '2 colheres (sopa) de manteiga derretida'],
    passos: [
      { t: 'Misture os secos, depois o leite, o ovo e a manteiga.' },
      { t: 'Deixe a massa descansar.', min: 5 },
      { t: 'Doure porções em frigideira untada, cerca de 2 minutos de cada lado.', min: 2 },
    ],
  },
];
