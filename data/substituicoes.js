// Tabela de substituições de ingredientes.
// "nomes": como o ingrediente pode aparecer nas receitas (português e inglês, sem acento).
// "trocas": [ por que trocar, proporção / dica ]
window.SUBSTITUICOES = [
  { ing: 'Manteiga', nomes: ['manteiga', 'butter'], trocas: [
    ['Margarina', 'Mesma quantidade.'],
    ['Óleo vegetal', 'Use 3/4 da quantidade (100 g de manteiga ≈ 80 ml de óleo).'],
    ['Azeite', 'Use 3/4 da quantidade; melhor em pratos salgados.'],
    ['Óleo de coco', 'Mesma quantidade; deixa um leve sabor de coco.'],
  ] },
  { ing: 'Ovo', nomes: ['ovo', 'ovos', 'egg', 'eggs'], trocas: [
    ['Linhaça + água', '1 colher (sopa) de linhaça moída + 3 colheres (sopa) de água = 1 ovo. Descanse 10 min.'],
    ['Banana amassada', '1/2 banana = 1 ovo (bolos doces).'],
    ['Iogurte natural', '1/4 de xícara = 1 ovo.'],
    ['Aquafaba', '3 colheres (sopa) da água do grão-de-bico = 1 ovo.'],
  ] },
  { ing: 'Leite', nomes: ['leite', 'milk'], trocas: [
    ['Leite vegetal (aveia, amêndoas, soja)', 'Mesma quantidade.'],
    ['Água + manteiga', '1 xícara de água + 1 colher (sopa) de manteiga.'],
    ['Leite em pó', '2 colheres (sopa) cheias + 1 xícara de água.'],
  ] },
  { ing: 'Creme de leite', nomes: ['creme de leite', 'heavy cream', 'double cream', 'single cream', 'cream'], trocas: [
    ['Leite + manteiga', '3/4 xícara de leite + 1/4 xícara de manteiga derretida.'],
    ['Iogurte natural integral', 'Mesma quantidade; não deixe ferver.'],
    ['Leite de coco', 'Mesma quantidade; ótimo em pratos com camarão e frango.'],
    ['Requeijão', 'Mesma quantidade, diluído em um pouco de leite.'],
  ] },
  { ing: 'Leite condensado', nomes: ['leite condensado', 'condensed milk'], trocas: [
    ['Caseiro', '1 xícara de leite em pó + 3/4 xícara de açúcar + 1/2 xícara de água quente + 1 colher (sopa) de manteiga, batidos.'],
  ] },
  { ing: 'Requeijão', nomes: ['requeijao', 'cream cheese'], trocas: [
    ['Cream cheese', 'Mesma quantidade.'],
    ['Ricota amassada com leite', 'Mesma quantidade.'],
  ] },
  { ing: 'Iogurte natural', nomes: ['iogurte', 'yogurt', 'yoghurt'], trocas: [
    ['Coalhada', 'Mesma quantidade.'],
    ['Leite + limão', '1 xícara de leite + 1 colher (sopa) de limão, descanse 10 min.'],
  ] },
  { ing: 'Fermento em pó', nomes: ['fermento em po', 'fermento', 'baking powder'], trocas: [
    ['Bicarbonato + limão/vinagre', '1 colher (chá) de bicarbonato + 1 colher (sopa) de limão = 1 colher (sopa) de fermento.'],
  ] },
  { ing: 'Bicarbonato de sódio', nomes: ['bicarbonato', 'baking soda', 'bicarbonate of soda'], trocas: [
    ['Fermento em pó', 'Use o triplo da quantidade.'],
  ] },
  { ing: 'Farinha de trigo', nomes: ['farinha de trigo', 'plain flour', 'all-purpose flour', 'flour'], trocas: [
    ['Farinha sem glúten (mix)', 'Mesma quantidade + 1/2 colher (chá) de goma xantana por xícara.'],
    ['Farinha de aveia', 'Mesma quantidade; resultado mais denso.'],
    ['Amido de milho (para engrossar)', 'Use metade da quantidade.'],
  ] },
  { ing: 'Amido de milho', nomes: ['amido de milho', 'maisena', 'cornflour', 'cornstarch'], trocas: [
    ['Farinha de trigo', 'Use o dobro da quantidade.'],
    ['Fécula de batata ou polvilho', 'Mesma quantidade.'],
  ] },
  { ing: 'Farinha de rosca', nomes: ['farinha de rosca', 'breadcrumbs', 'panko'], trocas: [
    ['Pão amanhecido triturado', 'Mesma quantidade.'],
    ['Farinha de milho ou aveia', 'Mesma quantidade.'],
    ['Biscoito de água e sal triturado', 'Mesma quantidade.'],
  ] },
  { ing: 'Açúcar', nomes: ['acucar', 'sugar', 'caster sugar'], trocas: [
    ['Açúcar mascavo ou demerara', 'Mesma quantidade; sabor mais caramelizado.'],
    ['Mel', 'Use 3/4 da quantidade e reduza um pouco o líquido.'],
    ['Adoçante culinário', 'Siga a equivalência da embalagem.'],
  ] },
  { ing: 'Açúcar mascavo', nomes: ['acucar mascavo', 'brown sugar'], trocas: [
    ['Açúcar refinado + mel', '1 xícara de açúcar + 1 colher (sopa) de mel.'],
  ] },
  { ing: 'Mel', nomes: ['mel', 'honey'], trocas: [
    ['Melado ou xarope de bordo', 'Mesma quantidade.'],
    ['Açúcar mascavo', 'Use 1 1/4 da quantidade + um pouco de água.'],
  ] },
  { ing: 'Chocolate em pó', nomes: ['chocolate em po', 'cacau', 'cocoa'], trocas: [
    ['Cacau em pó', 'Use metade da quantidade e acrescente um pouco de açúcar.'],
    ['Achocolatado', 'Use o dobro e reduza o açúcar da receita.'],
  ] },
  { ing: 'Vinho branco', nomes: ['vinho branco', 'white wine'], trocas: [
    ['Caldo de legumes + vinagre', '1 xícara de caldo + 1 colher (sopa) de vinagre de vinho branco.'],
    ['Suco de uva branca + limão', 'Mesma quantidade.'],
  ] },
  { ing: 'Vinho tinto', nomes: ['vinho tinto', 'red wine'], trocas: [
    ['Caldo de carne + vinagre', '1 xícara de caldo + 1 colher (sopa) de vinagre de vinho tinto.'],
    ['Suco de uva integral', 'Mesma quantidade.'],
  ] },
  { ing: 'Limão', nomes: ['limao', 'limoes', 'lemon', 'lime'], trocas: [
    ['Vinagre', 'Metade da quantidade (para acidez).'],
    ['Laranja', 'Mesma quantidade; menos ácido.'],
  ] },
  { ing: 'Cebola', nomes: ['cebola', 'onion', 'onions', 'shallot'], trocas: [
    ['Alho-poró', 'Mesma quantidade.'],
    ['Cebolinha', 'Use mais quantidade; sabor mais suave.'],
    ['Cebola em pó', '1 colher (sopa) = 1 cebola média.'],
  ] },
  { ing: 'Alho', nomes: ['alho', 'garlic'], trocas: [
    ['Alho em pó', '1/4 de colher (chá) = 1 dente.'],
    ['Alho-poró ou cebolinha', 'Sabor mais suave.'],
  ] },
  { ing: 'Tomate', nomes: ['tomate', 'tomato', 'tomatoes'], trocas: [
    ['Tomate pelado em lata', 'Mesma quantidade.'],
    ['Extrato de tomate + água', '1 colher (sopa) de extrato + 1/2 xícara de água = 1 tomate.'],
  ] },
  { ing: 'Molho de tomate', nomes: ['molho de tomate', 'passata', 'tomato sauce', 'chopped tomatoes'], trocas: [
    ['Tomates frescos batidos', '4 tomates ≈ 1 sachê; cozinhe por 15 min.'],
    ['Extrato de tomate + água', '2 colheres (sopa) + 1 xícara de água.'],
  ] },
  { ing: 'Ketchup', nomes: ['ketchup'], trocas: [['Extrato de tomate + açúcar + vinagre', '1 colher (sopa) de cada, misturados.']] },
  { ing: 'Mostarda', nomes: ['mostarda', 'mustard'], trocas: [['Mostarda em pó + água', '1 colher (chá) de pó + 1 colher (chá) de água.'], ['Raiz-forte', 'Use metade.']] },
  { ing: 'Molho de soja (shoyu)', nomes: ['shoyu', 'molho de soja', 'soy sauce'], trocas: [['Molho inglês', 'Use metade + um pouco de sal.'], ['Missô diluído', '1 colher (chá) em 1 colher (sopa) de água.']] },
  { ing: 'Caldo de legumes/carne/frango', nomes: ['caldo', 'stock', 'broth'], trocas: [
    ['Água + tablete', '1 tablete para cada 500 ml.'],
    ['Água + legumes', 'Cozinhe cebola, cenoura e salsão por 20 min.'],
  ] },
  { ing: 'Queijo parmesão', nomes: ['parmesao', 'parmesan', 'pecorino'], trocas: [['Queijo meia cura ralado', 'Mesma quantidade.'], ['Levedura nutricional (vegano)', 'Metade da quantidade.']] },
  { ing: 'Muçarela', nomes: ['mucarela', 'mussarela', 'mozzarella'], trocas: [['Queijo prato', 'Mesma quantidade.'], ['Provolone', 'Mesma quantidade; sabor mais forte.']] },
  { ing: 'Bacon', nomes: ['bacon', 'pancetta'], trocas: [['Linguiça calabresa', 'Mesma quantidade.'], ['Paio ou presunto', 'Mesma quantidade.'], ['Páprica defumada (vegetariano)', '1 colher (chá) para dar o sabor defumado.']] },
  { ing: 'Carne moída', nomes: ['carne moida', 'minced beef', 'ground beef', 'mince'], trocas: [['Frango moído', 'Mesma quantidade.'], ['Proteína de soja hidratada', '1 xícara seca rende cerca de 500 g.'], ['Lentilha cozida', 'Mesma quantidade.']] },
  { ing: 'Frango', nomes: ['frango', 'chicken'], trocas: [['Peru', 'Mesma quantidade.'], ['Tofu firme ou grão-de-bico (vegetariano)', 'Mesma quantidade.']] },
  { ing: 'Camarão', nomes: ['camarao', 'camaroes', 'prawn', 'prawns', 'shrimp'], trocas: [['Peixe branco em cubos', 'Mesma quantidade.'], ['Lula', 'Mesma quantidade.'], ['Palmito (vegetariano)', 'Mesma quantidade.']] },
  { ing: 'Leite de coco', nomes: ['leite de coco', 'coconut milk'], trocas: [['Coco ralado batido com água quente', '1 xícara de coco + 1 xícara de água, coado.'], ['Creme de leite', 'Mesma quantidade.']] },
  { ing: 'Azeite de dendê', nomes: ['dende', 'palm oil'], trocas: [['Azeite + colorau (urucum)', '2 colheres (sopa) de azeite + 1 colher (chá) de colorau.']] },
  { ing: 'Azeite', nomes: ['azeite', 'olive oil'], trocas: [['Óleo vegetal', 'Mesma quantidade.'], ['Manteiga derretida', 'Mesma quantidade.']] },
  { ing: 'Óleo', nomes: ['oleo', 'vegetable oil', 'sunflower oil'], trocas: [['Azeite', 'Mesma quantidade.'], ['Manteiga derretida', 'Use 1 1/4 da quantidade.']] },
  { ing: 'Coentro', nomes: ['coentro', 'coriander', 'cilantro'], trocas: [['Salsinha', 'Mesma quantidade.']] },
  { ing: 'Salsinha', nomes: ['salsinha', 'salsa', 'parsley'], trocas: [['Coentro', 'Mesma quantidade (sabor mais forte).'], ['Cebolinha', 'Mesma quantidade.']] },
  { ing: 'Manjericão', nomes: ['manjericao', 'basil'], trocas: [['Orégano', '1/3 da quantidade, se seco.'], ['Espinafre + um pouco de hortelã', 'Para pesto.']] },
  { ing: 'Alecrim', nomes: ['alecrim', 'rosemary'], trocas: [['Tomilho', 'Mesma quantidade.'], ['Sálvia', 'Mesma quantidade.']] },
  { ing: 'Páprica', nomes: ['paprica', 'paprika'], trocas: [['Colorau + pitada de pimenta', 'Mesma quantidade.'], ['Pimenta calabresa', 'Use bem menos; é picante.']] },
  { ing: 'Pimenta-do-reino', nomes: ['pimenta-do-reino', 'pimenta do reino', 'black pepper', 'pepper'], trocas: [['Pimenta branca', 'Mesma quantidade.'], ['Pimenta rosa', 'Mesma quantidade; mais suave.']] },
  { ing: 'Champignon', nomes: ['champignon', 'cogumelo', 'mushroom'], trocas: [['Shimeji ou shiitake', 'Mesma quantidade.'], ['Palmito', 'Mesma quantidade.']] },
  { ing: 'Batata', nomes: ['batata', 'potato', 'potatoes'], trocas: [['Mandioquinha', 'Mesma quantidade.'], ['Batata-doce', 'Mesma quantidade; mais doce.'], ['Mandioca', 'Cozinhe por mais tempo.']] },
  { ing: 'Arroz arbóreo', nomes: ['arroz arboreo', 'arborio', 'risotto rice'], trocas: [['Arroz carnaroli', 'Mesma quantidade.'], ['Arroz agulhinha', 'Mesma quantidade; fica menos cremoso.']] },
  { ing: 'Polvilho', nomes: ['polvilho', 'tapioca'], trocas: [['Polvilho doce', 'Pão de queijo fica menos aerado.'], ['Fécula de mandioca', 'Mesma quantidade.']] },
  { ing: 'Mandioca', nomes: ['mandioca', 'aipim', 'macaxeira', 'cassava'], trocas: [['Batata', 'Mesma quantidade.'], ['Inhame', 'Mesma quantidade.']] },

  // ---- Doces, chocolates e confeitaria ----
  { ing: 'Chocolate granulado', nomes: ['chocolate granulado', 'granulado', 'sprinkles', 'chocolate sprinkles'], trocas: [
    ['Chocolate meio amargo picado', 'Mesma quantidade, picado bem miúdo. Na massa do bolo formigueiro fica igual.'],
    ['Gotas de chocolate', 'Mesma quantidade; as gotas forneáveis não derretem na massa.'],
    ['Chocolate raspado', 'Rale uma barra no lado grosso do ralador. Bom para decorar.'],
    ['Confeitos coloridos', 'Mesma quantidade, só para decorar (na massa podem soltar cor).'],
  ] },
  { ing: 'Chocolate em barra', nomes: ['chocolate meio amargo', 'chocolate amargo', 'chocolate ao leite', 'dark chocolate', 'milk chocolate', 'gotas de chocolate', 'chocolate chips'], trocas: [
    ['Cacau em pó + manteiga + açúcar', '3 colheres (sopa) de cacau + 1 colher (sopa) de manteiga + 1 colher (sopa) de açúcar ≈ 30 g de chocolate meio amargo.'],
    ['Outro tipo de chocolate', 'Mesma quantidade. O ao leite é mais doce: diminua um pouco o açúcar da receita.'],
    ['Gotas de chocolate', 'Mesma quantidade.'],
  ] },
  { ing: 'Chocolate branco', nomes: ['chocolate branco', 'white chocolate'], trocas: [
    ['Chocolate ao leite', 'Mesma quantidade; muda a cor e fica mais achocolatado.'],
  ] },
  { ing: 'Açúcar de confeiteiro', nomes: ['acucar de confeiteiro', 'icing sugar', 'powdered sugar'], trocas: [
    ['Açúcar refinado batido', 'Bata no liquidificador seco até virar pó, com 1 colher (sopa) de amido de milho por xícara.'],
  ] },
  { ing: 'Essência de baunilha', nomes: ['essencia de baunilha', 'extrato de baunilha', 'baunilha', 'vanilla', 'vanilla extract'], trocas: [
    ['Fava de baunilha', 'Sementes de 1/2 fava = 1 colher (chá) de essência.'],
    ['Raspas de limão ou laranja', '1 colher (chá) de raspas; muda o aroma, mas perfuma bem.'],
  ] },
  { ing: 'Coco ralado', nomes: ['coco ralado', 'coco', 'coconut', 'desiccated coconut'], trocas: [
    ['Coco fresco ralado', 'Mesma quantidade; fica mais úmido.'],
    ['Coco ralado sem açúcar / com açúcar', 'Mesma quantidade; acerte o açúcar da receita.'],
    ['Aveia em flocos', 'Mesma quantidade; dá textura, mas sem sabor de coco.'],
  ] },
  { ing: 'Óleo de coco', nomes: ['oleo de coco', 'coconut oil'], trocas: [['Manteiga', 'Mesma quantidade.'], ['Óleo vegetal', 'Mesma quantidade.']] },
  { ing: 'Doce de leite', nomes: ['doce de leite', 'dulce de leche'], trocas: [
    ['Leite condensado cozido na panela', 'Cozinhe 1 lata em fogo baixo, mexendo sempre, até ficar cor de caramelo (cerca de 30 min).'],
    ['Brigadeiro branco', 'Mesma quantidade; menos sabor de caramelo.'],
  ] },
  { ing: 'Goiabada', nomes: ['goiabada', 'guava paste'], trocas: [['Marmelada ou bananada', 'Mesma quantidade.'], ['Geleia firme de frutas vermelhas', 'Mesma quantidade (mais mole).']] },
  { ing: 'Gelatina sem sabor', nomes: ['gelatina incolor', 'gelatina sem sabor', 'gelatin', 'gelatine'], trocas: [
    ['Gelatina em folhas', '6 folhas ≈ 1 envelope (12 g) de pó. Hidrate em água fria e esprema.'],
    ['Ágar-ágar (vegano)', 'Cerca de 1 colher (chá) por envelope. Precisa ferver por 2 min e firma mais.'],
  ] },
  { ing: 'Creme de leite fresco', nomes: ['creme de leite fresco', 'whipping cream', 'chantilly'], trocas: [
    ['Creme de leite de caixinha', 'Mesma quantidade para molhos e recheios. Não vira chantilly.'],
    ['Creme vegetal para chantilly', 'Para bater: siga a embalagem.'],
  ] },
  { ing: 'Gema para pincelar', nomes: ['gema para pincelar', 'gema batida para pincelar', 'egg wash'], trocas: [
    ['Ovo inteiro batido', 'Mesmo uso; brilho um pouco menor.'],
    ['Leite ou manteiga derretida', 'Doura menos, mas dá cor.'],
  ] },
  { ing: 'Gema', nomes: ['gema', 'gemas', 'egg yolk', 'egg yolks'], trocas: [['Ovo inteiro', '1 ovo inteiro no lugar de 2 gemas; fica menos cremoso.']] },
  { ing: 'Fermento biológico', nomes: ['fermento biologico', 'fermento biologico seco', 'fermento biologico fresco', 'yeast', 'dried yeast', 'fast-action yeast'], trocas: [
    ['Fermento fresco ↔ seco', '10 g de fermento seco = 30 g de fresco.'],
  ] },
  { ing: 'Café', nomes: ['cafe', 'cafe forte', 'coffee', 'espresso'], trocas: [['Café solúvel', '1 colher (chá) dissolvida em 1/2 xícara de água quente.']] },

  // ---- Frutas ----
  { ing: 'Laranja', nomes: ['laranja', 'orange', 'oranges'], trocas: [['Tangerina (mexerica)', 'Mesma quantidade.'], ['Suco de laranja pronto', 'Mesma quantidade (sem as raspas).']] },
  { ing: 'Banana', nomes: ['banana', 'banana-nanica', 'banana-prata', 'banana-da-terra', 'bananas-nanicas', 'bananas-da-terra'], trocas: [
    ['Outra variedade de banana', 'Nanica e prata se trocam; a da terra é melhor para fritar e assar.'],
    ['Maçã ralada ou purê de maçã', 'Mesma quantidade, em bolos.'],
  ] },
  { ing: 'Abacaxi', nomes: ['abacaxi', 'pineapple'], trocas: [['Abacaxi em calda', 'Mesma quantidade, escorrido; mais doce.'], ['Pêssego em calda', 'Mesma quantidade, em bolos invertidos.']] },
  { ing: 'Maracujá', nomes: ['maracuja', 'passion fruit'], trocas: [['Polpa congelada', 'Mesma quantidade.'], ['Suco concentrado', 'Mesma quantidade; diminua outro líquido da receita.']] },
  { ing: 'Frutas vermelhas', nomes: ['frutas vermelhas', 'morango', 'morangos', 'amora', 'amoras', 'mirtilo', 'mirtilos', 'framboesa', 'framboesas', 'berries', 'strawberries', 'blueberries', 'raspberries'], trocas: [
    ['Outra fruta vermelha', 'Morango, amora, mirtilo e framboesa se trocam na mesma quantidade.'],
    ['Frutas vermelhas congeladas', 'Mesma quantidade; escorra o líquido.'],
  ] },
  { ing: 'Uva-passa', nomes: ['uva-passa', 'uvas-passas', 'uva passa', 'uvas passas', 'passas', 'raisins', 'sultanas'], trocas: [['Damasco seco picado', 'Mesma quantidade.'], ['Ameixa-preta picada', 'Mesma quantidade.'], ['Cranberry seco', 'Mesma quantidade.']] },
  { ing: 'Ameixa-preta', nomes: ['ameixa-preta', 'ameixas-pretas', 'ameixa preta', 'ameixas pretas', 'prunes'], trocas: [['Damasco seco', 'Mesma quantidade.'], ['Tâmara', 'Mesma quantidade; mais doce.']] },

  // ---- Castanhas e sementes ----
  { ing: 'Nozes e castanhas', nomes: ['nozes', 'noz', 'castanha-do-para', 'castanhas-do-para', 'castanha-de-caju', 'castanhas-de-caju', 'amendoas', 'walnuts', 'pecans', 'almonds', 'cashews', 'hazelnuts', 'avelas'], trocas: [
    ['Outra castanha', 'Nozes, amêndoas, castanha-de-caju e castanha-do-pará se trocam na mesma quantidade.'],
    ['Amendoim torrado', 'Mesma quantidade; mais barato.'],
    ['Sementes de girassol ou abóbora', 'Mesma quantidade; boa opção para quem tem alergia a castanhas.'],
  ] },
  { ing: 'Amendoim', nomes: ['amendoim', 'peanuts', 'peanut'], trocas: [['Castanha-de-caju', 'Mesma quantidade.'], ['Sementes de girassol', 'Mesma quantidade (sem alergia a amendoim).']] },
  { ing: 'Pasta de amendoim', nomes: ['pasta de amendoim', 'peanut butter'], trocas: [['Pasta de castanha ou de amêndoa', 'Mesma quantidade.'], ['Tahine', 'Mesma quantidade; sabor de gergelim.']] },
  { ing: 'Tahine', nomes: ['tahine', 'tahini'], trocas: [['Gergelim torrado batido com óleo', '1/2 xícara de gergelim + 2 colheres (sopa) de óleo, batidos até virar pasta.'], ['Pasta de amendoim', 'Mesma quantidade.']] },

  // ---- Laticínios e ovos ----
  { ing: 'Ricota', nomes: ['ricota', 'ricotta'], trocas: [['Queijo cottage', 'Mesma quantidade.'], ['Queijo minas frescal amassado', 'Mesma quantidade.'], ['Tofu amassado (vegano)', 'Mesma quantidade + sal.']] },
  { ing: 'Queijo minas', nomes: ['queijo minas', 'queijo minas frescal', 'queijo fresco', 'feta'], trocas: [['Ricota', 'Mesma quantidade; mais seca.'], ['Muçarela de búfala', 'Mesma quantidade.']] },
  { ing: 'Queijo coalho', nomes: ['queijo coalho', 'queijo de coalho', 'halloumi'], trocas: [['Halloumi', 'Mesma quantidade.'], ['Provolone em fatias grossas', 'Para grelhar.']] },
  { ing: 'Queijo gruyère', nomes: ['gruyere', 'queijo gruyere', 'emmental', 'queijo suico'], trocas: [['Emmental', 'Mesma quantidade.'], ['Queijo prato + parmesão', 'Metade de cada.']] },
  { ing: 'Queijo prato', nomes: ['queijo prato', 'cheddar'], trocas: [['Muçarela', 'Mesma quantidade.'], ['Queijo estepe ou gouda', 'Mesma quantidade.']] },
  { ing: 'Maionese', nomes: ['maionese', 'mayonnaise', 'mayo'], trocas: [['Iogurte natural', 'Mesma quantidade + pitada de sal e gotas de limão.'], ['Creme de leite + limão + mostarda', '1/2 xícara de creme + 1 colher (chá) de cada.']] },

  // ---- Carnes, peixes e embutidos ----
  { ing: 'Presunto', nomes: ['presunto', 'ham'], trocas: [['Peito de peru', 'Mesma quantidade.'], ['Frango desfiado', 'Mesma quantidade.']] },
  { ing: 'Linguiça', nomes: ['linguica calabresa', 'calabresa', 'linguica', 'linguica toscana', 'chorizo', 'sausage', 'sausages'], trocas: [['Paio', 'Mesma quantidade.'], ['Bacon', 'Mesma quantidade.'], ['Linguiça de outro tipo', 'Toscana é mais suave; calabresa é defumada.']] },
  { ing: 'Carne-seca', nomes: ['carne-seca', 'carne seca', 'charque', 'jerked beef'], trocas: [['Carne de sol', 'Mesma quantidade; dessalga mais rápido.'], ['Costela bovina cozida e desfiada', 'Mesma quantidade; acerte o sal.']] },
  { ing: 'Bacalhau', nomes: ['bacalhau', 'salt cod'], trocas: [
    ['Peixe branco firme fresco', 'Pescada amarela, merluza ou cação: mesma quantidade, sem dessalgar. Acerte o sal.'],
    ['Saithe ou zarbo salgado', 'Mesma quantidade; mais barato, dessalgue igual.'],
  ] },
  { ing: 'Peixe branco', nomes: ['pescada', 'merluza', 'tilapia', 'linguado', 'robalo', 'namorado', 'white fish', 'haddock', 'hake', 'cod'], trocas: [
    ['Outro peixe branco', 'Tilápia, merluza, pescada e linguado se trocam na mesma quantidade. Filés finos cozinham mais rápido.'],
  ] },
  { ing: 'Salmão', nomes: ['salmao', 'salmon'], trocas: [['Truta', 'Mesma quantidade.'], ['Atum fresco', 'Mesma quantidade; cozinhe menos.']] },
  { ing: 'Atum fresco', nomes: ['atum fresco', 'tuna steak', 'tuna steaks'], trocas: [['Salmão', 'Mesma quantidade.'], ['Truta', 'Mesma quantidade.']] },
  { ing: 'Atum em lata', nomes: ['atum', 'atum em oleo', 'atum em lata', 'tuna'], trocas: [['Sardinha em lata', 'Mesma quantidade.'], ['Frango desfiado', 'Mesma quantidade.']] },
  { ing: 'Cordeiro', nomes: ['cordeiro', 'lamb'], trocas: [['Cabrito', 'Mesma quantidade.'], ['Pernil ou paleta suína', 'Mesma quantidade; sabor mais suave.']] },
  { ing: 'Lombo suíno', nomes: ['lombo suino', 'lombo de porco', 'pork loin'], trocas: [['Pernil suíno', 'Mesma quantidade; asse mais tempo.'], ['Filé-mignon suíno', 'Mesma quantidade; asse menos tempo.']] },

  // ---- Legumes e verduras ----
  { ing: 'Pimentão', nomes: ['pimentao', 'pimentoes', 'pimentao vermelho', 'pimentao verde', 'pimentao amarelo', 'bell pepper', 'red pepper', 'green pepper', 'yellow pepper'], trocas: [
    ['Pimentão de outra cor', 'Mesma quantidade; vermelho e amarelo são mais doces que o verde.'],
    ['Pimentão assado em conserva', 'Mesma quantidade, escorrido.'],
  ] },
  { ing: 'Cenoura', nomes: ['cenoura', 'carrot', 'carrots'], trocas: [['Abóbora cabotiá', 'Mesma quantidade (inclusive em bolo).'], ['Batata-doce', 'Mesma quantidade.']] },
  { ing: 'Abobrinha', nomes: ['abobrinha', 'abobrinhas', 'zucchini', 'courgette', 'courgettes'], trocas: [['Berinjela', 'Mesma quantidade.'], ['Chuchu', 'Mesma quantidade; mais aguado.']] },
  { ing: 'Berinjela', nomes: ['berinjela', 'berinjelas', 'eggplant', 'aubergine', 'aubergines'], trocas: [['Abobrinha', 'Mesma quantidade.'], ['Cogumelo portobello', 'Mesma quantidade.']] },
  { ing: 'Abóbora', nomes: ['abobora', 'abobora cabotia', 'abobora-cabotia', 'cabotia', 'pumpkin', 'butternut squash', 'squash'], trocas: [['Batata-doce', 'Mesma quantidade.'], ['Cenoura', 'Mesma quantidade.']] },
  { ing: 'Chuchu', nomes: ['chuchu', 'chuchus', 'chayote'], trocas: [['Abobrinha', 'Mesma quantidade.']] },
  { ing: 'Mandioquinha', nomes: ['mandioquinha', 'batata-baroa', 'batata baroa'], trocas: [['Batata', 'Mesma quantidade.'], ['Inhame', 'Mesma quantidade.']] },
  { ing: 'Brócolis', nomes: ['brocolis', 'broccoli'], trocas: [['Couve-flor', 'Mesma quantidade.'], ['Vagem', 'Mesma quantidade.']] },
  { ing: 'Couve-flor', nomes: ['couve-flor', 'cauliflower'], trocas: [['Brócolis', 'Mesma quantidade.']] },
  { ing: 'Espinafre', nomes: ['espinafre', 'spinach'], trocas: [['Couve picada fina', 'Mesma quantidade.'], ['Acelga', 'Mesma quantidade.']] },
  { ing: 'Couve', nomes: ['couve', 'couve-manteiga', 'kale'], trocas: [['Espinafre', 'Mesma quantidade.'], ['Repolho em tiras finas', 'Mesma quantidade.']] },
  { ing: 'Ervilha', nomes: ['ervilha', 'ervilhas', 'peas'], trocas: [['Milho verde', 'Mesma quantidade.'], ['Vagem picada', 'Mesma quantidade.']] },
  { ing: 'Milho verde', nomes: ['milho verde', 'sweetcorn', 'corn kernels'], trocas: [['Ervilha', 'Mesma quantidade.'], ['Palmito picado', 'Mesma quantidade.']] },
  { ing: 'Palmito', nomes: ['palmito', 'hearts of palm'], trocas: [['Alcachofra em conserva', 'Mesma quantidade.'], ['Aspargos', 'Mesma quantidade.']] },
  { ing: 'Azeitona', nomes: ['azeitona', 'azeitonas', 'olives', 'olive'], trocas: [['Azeitona de outra cor', 'Mesma quantidade.'], ['Alcaparras', 'Use 1/3 da quantidade; mais salgadas.']] },
  { ing: 'Alcaparra', nomes: ['alcaparra', 'alcaparras', 'capers'], trocas: [['Azeitona verde picada', 'Mesma quantidade.'], ['Picles picado', 'Mesma quantidade.']] },
  { ing: 'Cebolinha pérola', nomes: ['cebolinhas perola', 'cebolinha perola', 'cebolas perola', 'pearl onions'], trocas: [['Cebola pequena em quartos', 'Mesma quantidade.'], ['Echalota', 'Mesma quantidade.']] },

  // ---- Grãos, massas e pães ----
  { ing: 'Arroz', nomes: ['arroz', 'arroz cozido', 'rice'], trocas: [['Quinoa', 'Mesma quantidade; cozinhe 15 min.'], ['Couve-flor ralada', 'Mesma quantidade; versão leve.']] },
  { ing: 'Massa (macarrão)', nomes: ['macarrao', 'espaguete', 'spaghetti', 'penne', 'parafuso', 'talharim', 'fettuccine', 'rigatoni', 'linguine', 'fusilli', 'pasta'], trocas: [
    ['Outro formato de massa', 'Mesma quantidade; siga o tempo da embalagem.'],
    ['Massa sem glúten', 'Mesma quantidade.'],
    ['Abobrinha em tiras', 'Versão leve; refogue só 2 min.'],
  ] },
  { ing: 'Massa de lasanha', nomes: ['massa de lasanha', 'lasagne sheets', 'lasagna sheets'], trocas: [['Fatias finas de abobrinha ou berinjela grelhadas', 'Versão sem massa.'], ['Panquecas finas', 'Monte em camadas no lugar da massa.']] },
  { ing: 'Fubá', nomes: ['fuba', 'cornmeal', 'polenta'], trocas: [['Farinha de milho flocada batida', 'Bata no liquidificador e use a mesma quantidade.'], ['Polenta instantânea', 'Mesma quantidade.']] },
  { ing: 'Aveia', nomes: ['aveia', 'aveia em flocos', 'oats', 'rolled oats'], trocas: [['Quinoa em flocos', 'Mesma quantidade.'], ['Farinha de trigo integral', 'Mesma quantidade, em bolos e massas.']] },
  { ing: 'Trigo para quibe', nomes: ['trigo para quibe', 'trigo para kibe', 'bulgur', 'bulgar'], trocas: [['Quinoa', 'Mesma quantidade, cozida.'], ['Cuscuz marroquino', 'Mesma quantidade, hidratado.']] },
  { ing: 'Feijão', nomes: ['feijao', 'feijao-preto', 'feijao preto', 'feijao carioca', 'feijao vermelho', 'feijao-branco', 'feijao branco', 'beans', 'black beans', 'kidney beans'], trocas: [['Outro tipo de feijão', 'Mesma quantidade.'], ['Lentilha', 'Mesma quantidade; cozinha mais rápido.']] },
  { ing: 'Grão-de-bico', nomes: ['grao-de-bico', 'grao de bico', 'chickpeas', 'chickpea'], trocas: [['Feijão-branco', 'Mesma quantidade.'], ['Lentilha', 'Mesma quantidade.']] },
  { ing: 'Lentilha', nomes: ['lentilha', 'lentilhas', 'lentils'], trocas: [['Ervilha seca partida', 'Mesma quantidade.'], ['Grão-de-bico cozido', 'Mesma quantidade.']] },
  { ing: 'Tofu', nomes: ['tofu'], trocas: [['Queijo coalho ou minas (vegetariano)', 'Mesma quantidade.'], ['Grão-de-bico', 'Mesma quantidade.']] },
  { ing: 'Pão', nomes: ['pao frances', 'paes franceses', 'pao de forma', 'pao italiano', 'bread'], trocas: [['Outro pão', 'Francês, de forma e italiano se trocam na mesma quantidade.'], ['Pão sírio', 'Mesma quantidade.']] },
  { ing: 'Tortilha', nomes: ['tortilha', 'tortilhas', 'tortilla', 'tortillas'], trocas: [['Tortilha de trigo', 'Mesma quantidade.'], ['Pão sírio fino', 'Mesma quantidade.'], ['Folhas de alface', 'Versão leve.']] },
  { ing: 'Massa folhada', nomes: ['massa folhada', 'puff pastry'], trocas: [['Massa de pastel', 'Mesma quantidade; mais fina e menos folhada.'], ['Massa podre caseira', 'Mesma quantidade.']] },

  // ---- Temperos, ervas e molhos ----
  { ing: 'Cheiro-verde', nomes: ['cheiro-verde', 'cheiro verde'], trocas: [['Só salsinha ou só cebolinha', 'Mesma quantidade.'], ['Coentro + cebolinha', 'Mesma quantidade (sabor mais forte).']] },
  { ing: 'Cebolinha', nomes: ['cebolinha', 'cebolinha-verde', 'spring onion', 'spring onions', 'scallion', 'scallions', 'green onion', 'green onions'], trocas: [['Parte verde do alho-poró', 'Mesma quantidade.'], ['Cebola roxa bem picada', 'Use metade.']] },
  { ing: 'Hortelã', nomes: ['hortela', 'mint'], trocas: [['Manjericão', 'Mesma quantidade.'], ['Salsinha + raspas de limão', 'Mesma quantidade.']] },
  { ing: 'Endro (dill)', nomes: ['endro', 'dill'], trocas: [['Folhas de erva-doce', 'Mesma quantidade.'], ['Salsinha', 'Mesma quantidade.']] },
  { ing: 'Tomilho', nomes: ['tomilho', 'thyme'], trocas: [['Orégano', 'Mesma quantidade.'], ['Alecrim', 'Use metade.']] },
  { ing: 'Orégano', nomes: ['oregano'], trocas: [['Manjerona', 'Mesma quantidade.'], ['Tomilho ou manjericão seco', 'Mesma quantidade.']] },
  { ing: 'Sálvia', nomes: ['salvia', 'sage'], trocas: [['Alecrim', 'Use metade.'], ['Tomilho', 'Mesma quantidade.']] },
  { ing: 'Louro', nomes: ['louro', 'folha de louro', 'folhas de louro', 'bay leaf', 'bay leaves'], trocas: [['Tomilho', 'Uma pitada por folha.'], ['Orégano', 'Uma pitada por folha.']] },
  { ing: 'Noz-moscada', nomes: ['noz-moscada', 'nutmeg'], trocas: [['Pimenta-da-jamaica', 'Mesma quantidade.'], ['Canela', 'Uma pitada; mais doce.']] },
  { ing: 'Canela em pau', nomes: ['canela em pau', 'pau de canela', 'paus de canela', 'cinnamon stick', 'cinnamon sticks'], trocas: [['Canela em pó', '1/2 colher (chá) por pau; ponha no fim.']] },
  { ing: 'Canela em pó', nomes: ['canela', 'canela em po', 'cinnamon'], trocas: [['Noz-moscada ou cravo moído', 'Use 1/4 da quantidade.'], ['Pimenta-da-jamaica', 'Use metade.']] },
  { ing: 'Cravo-da-índia', nomes: ['cravo', 'cravos', 'cravo-da-india', 'cravos-da-india', 'cloves'], trocas: [['Canela em pau', '1 pau no lugar de 4 cravos.'], ['Pimenta-da-jamaica', 'Mesma quantidade.']] },
  { ing: 'Gengibre', nomes: ['gengibre', 'ginger'], trocas: [['Gengibre em pó', '1/4 de colher (chá) = 1 colher (sopa) de gengibre fresco.']] },
  { ing: 'Açafrão-da-terra (cúrcuma)', nomes: ['acafrao', 'acafrao-da-terra', 'curcuma', 'turmeric', 'saffron'], trocas: [['Colorau (urucum)', 'Mesma quantidade, para dar cor.'], ['Curry em pó', 'Mesma quantidade; muda o sabor.']] },
  { ing: 'Cominho', nomes: ['cominho', 'cumin'], trocas: [['Coentro em grão moído', 'Mesma quantidade.'], ['Curry em pó', 'Use metade.']] },
  { ing: 'Curry / garam masala', nomes: ['curry', 'curry em po', 'garam masala', 'curry powder'], trocas: [['Mistura caseira', '1 colher (chá) de cominho + 1 de coentro em pó + 1/2 de cúrcuma + pitada de canela e pimenta.']] },
  { ing: 'Pimenta calabresa', nomes: ['pimenta calabresa', 'pimenta-calabresa', 'chilli flakes', 'chili flakes', 'red pepper flakes'], trocas: [['Pimenta dedo-de-moça', '1 pimenta picada ≈ 1 colher (chá) de calabresa.'], ['Páprica picante', 'Mesma quantidade.'], ['Molho de pimenta', 'Algumas gotas, a gosto.']] },
  { ing: 'Pimenta dedo-de-moça', nomes: ['dedo-de-moca', 'pimenta dedo-de-moca', 'chilli', 'chili', 'chillies', 'chilies', 'jalapeno'], trocas: [['Pimenta calabresa', '1/2 colher (chá) por pimenta.'], ['Pimenta-biquinho', 'Mesma quantidade, sem ardor.']] },
  { ing: 'Sal grosso', nomes: ['sal grosso', 'coarse salt', 'rock salt'], trocas: [['Sal de parrilla', 'Mesma quantidade.'], ['Sal fino', 'Use bem menos, cerca de 1/3, e espalhe por igual.']] },
  { ing: 'Vinagre', nomes: ['vinagre', 'vinagre de vinho', 'vinagre de maca', 'vinegar'], trocas: [['Suco de limão', 'Mesma quantidade.'], ['Outro vinagre', 'Maçã, vinho e álcool se trocam na mesma quantidade.']] },
  { ing: 'Vinagre de arroz', nomes: ['vinagre de arroz', 'rice vinegar'], trocas: [['Vinagre de maçã + açúcar', 'Mesma quantidade + uma pitada de açúcar.']] },
  { ing: 'Mirin', nomes: ['mirin'], trocas: [['Saquê ou vinho branco + açúcar', '1 colher (sopa) + 1 colher (chá) de açúcar para cada colher (sopa) de mirin.']] },
  { ing: 'Molho inglês', nomes: ['molho ingles', 'worcestershire', 'worcestershire sauce'], trocas: [['Shoyu + limão + açúcar', '1 colher (sopa) de shoyu + gotas de limão + pitada de açúcar.']] },
  { ing: 'Molho barbecue', nomes: ['molho barbecue', 'barbecue sauce', 'bbq sauce'], trocas: [['Caseiro', '1/2 xícara de ketchup + 2 colheres (sopa) de mel + 1 de molho inglês + 1 colher (chá) de páprica defumada.']] },
  { ing: 'Extrato de tomate', nomes: ['extrato de tomate', 'massa de tomate', 'tomato paste', 'tomato puree'], trocas: [['Molho de tomate reduzido', 'Use o triplo e cozinhe até engrossar.'], ['Ketchup', 'Mesma quantidade; mais doce.']] },
  { ing: 'Tomate pelado', nomes: ['tomate pelado', 'tomates pelados', 'tinned tomatoes', 'canned tomatoes', 'plum tomatoes'], trocas: [['Tomates frescos maduros sem pele', 'Cerca de 6 tomates = 1 lata.'], ['Molho de tomate pronto', 'Mesma quantidade.']] },
  // ---- Nomes parecidos que precisam de troca própria (senão caem na troca errada) ----
  { ing: 'Batata palha', nomes: ['batata palha'], trocas: [['Mandioca ou batata-doce palha', 'Mesma quantidade.'], ['Batata frita em palitos bem finos', 'Mesma quantidade.']] },
  { ing: 'Broto de feijão', nomes: ['broto de feijao', 'brotos de feijao', 'moyashi', 'bean sprouts'], trocas: [['Acelga ou repolho em tiras finas', 'Mesma quantidade.']] },
  { ing: 'Licor de café', nomes: ['licor de cafe', 'coffee liqueur'], trocas: [['Café forte + açúcar', 'Mesma quantidade, adoçado (sem álcool).'], ['Conhaque ou rum', 'Mesma quantidade.']] },
  { ing: 'Licor de laranja', nomes: ['licor de laranja', 'cointreau', 'grand marnier', 'triple sec'], trocas: [['Suco de laranja + raspas', 'Mesma quantidade + 1 colher (chá) de raspas (sem álcool).'], ['Conhaque ou rum', 'Mesma quantidade.']] },
  { ing: 'Leite em pó', nomes: ['leite em po', 'milk powder'], trocas: [['Composto lácteo', 'Mesma quantidade.'], ['Leite líquido (em massas)', 'Troque 2 colheres (sopa) de pó + 1/4 de xícara de água por 1/4 de xícara de leite.']] },
  { ing: 'Tomate seco', nomes: ['tomate seco', 'tomates secos', 'sun-dried tomatoes'], trocas: [['Pimentão assado em conserva', 'Mesma quantidade.'], ['Tomate-cereja assado', 'Asse com azeite e sal a 180 °C por 40 min.']] },
  { ing: 'Óleo de gergelim', nomes: ['oleo de gergelim', 'sesame oil'], trocas: [['Óleo + gergelim torrado', '1 colher (sopa) de óleo + 1 colher (chá) de gergelim torrado moído.'], ['Azeite', 'Mesma quantidade, sem o aroma.']] },
  { ing: 'Ovo cozido', nomes: ['ovo cozido', 'ovos cozidos', 'hard-boiled egg', 'hard-boiled eggs'], trocas: [['Tofu firme em cubos (vegano)', 'Mesma quantidade, temperado com sal e cúrcuma.'], ['Deixar de fora', 'Em saladas e recheios, o prato funciona sem o ovo.']] },
  { ing: 'Farinha de mandioca', nomes: ['farinha de mandioca', 'farinha de mandioca fina', 'farinha de mandioca torrada', 'cassava flour'], trocas: [['Farinha de milho flocada', 'Mesma quantidade (em farofa).'], ['Farinha de rosca torrada', 'Mesma quantidade.']] },
  { ing: 'Goma de tapioca', nomes: ['goma de tapioca'], trocas: [['Polvilho doce hidratado', 'Hidrate com um pouco de água e peneire; mesma quantidade.']] },
  { ing: 'Gelatina com sabor', nomes: ['gelatina de morango', 'gelatina de cereja', 'gelatina de framboesa', 'gelatina de limao', 'gelatina de abacaxi', 'gelatina de uva'], trocas: [['Gelatina de outro sabor', 'Mesma quantidade; escolha uma cor parecida.'], ['Gelatina sem sabor + suco', '1 envelope (12 g) + 500 ml de suco da fruta adoçado.']] },
  { ing: 'Caldo de frango', nomes: ['caldo de frango', 'caldo de galinha', 'chicken stock', 'chicken broth'], trocas: [['Caldo de legumes', 'Mesma quantidade.'], ['Água + tablete', '1 tablete para cada 500 ml.']] },
  { ing: 'Caldo de carne', nomes: ['caldo de carne', 'beef stock', 'beef broth'], trocas: [['Caldo de legumes + shoyu', 'Mesma quantidade + 1 colher (chá) de shoyu.'], ['Água + tablete', '1 tablete para cada 500 ml.']] },
  { ing: 'Caldo de peixe', nomes: ['caldo de peixe', 'fish stock'], trocas: [['Caldo de legumes', 'Mesma quantidade.'], ['Caldo de camarão', 'Mesma quantidade.']] },
  { ing: 'Caldo de legumes', nomes: ['caldo de legumes', 'vegetable stock', 'vegetable broth'], trocas: [['Caldo de frango', 'Mesma quantidade (não vegetariano).'], ['Água + legumes', 'Cozinhe cebola, cenoura e salsão por 20 min.']] },
  // Sem troca boa: só para não cair em outra troca por engano
  { ing: 'Tapioca granulada', nomes: ['tapioca granulada'], trocas: [] },

  { ing: 'Cerveja', nomes: ['cerveja', 'beer', 'ale', 'lager', 'stout'], trocas: [['Água com gás gelada', 'Mesma quantidade (em massa de empanar).'], ['Caldo de carne', 'Mesma quantidade (em ensopados).']] },
];
