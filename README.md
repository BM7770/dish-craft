# Dish Craft

Site e app de receitas (funciona no navegador e pode ser instalado no celular), com categorias, cronômetro em cada passo, forno, troca de ingredientes, cinco idiomas e receitas enviadas pela comunidade.

## Testar no computador

```
node server.js
```

Depois abra http://localhost:5173.

## Site publicado

O site está em https://bm7770.github.io/dish-craft/.

A cada envio para a branch `main`, `.github/workflows/pages.yml` copia a pasta `public/` para a branch `gh-pages`, que o GitHub Pages mostra no site (**Settings → Pages → Deploy from a branch → gh-pages**).

## Ativar as receitas da comunidade

1. Em `public/config.js`, preencha `dono` (seu usuário do GitHub) e `repositorio` (o nome do repositório).
2. No repositório, abra **Issues → Labels** e crie o rótulo **aprovada**.
3. Pronto: o botão "Enviar receita" (rodapé ou página "Compartilhe sua receita") abre o formulário em `.github/ISSUE_TEMPLATE/receita.yml`.

Como funciona:

- Quem envia precisa de uma conta gratuita do GitHub. Cada envio vira uma *issue* com o rótulo "aguardando aprovação".
- Para publicar, abra a issue e adicione o rótulo **aprovada**. A receita aparece no site na categoria escolhida, com o selo "Da comunidade".
- Para tirar do site, remova o rótulo **aprovada** (ou feche a issue e remova o rótulo).
- O site lê as receitas aprovadas pela API pública do GitHub, sem chave. Essa API aceita 60 consultas por hora por visitante, o que basta para uso normal.

## Fontes de receitas

- Receitas da casa: `public/data/receitas.js`
- TheMealDB, Wikibooks Cookbook (CC BY-SA) e o acervo aberto RecipeNLG (via Hugging Face; uso não comercial), sem chave
- Spoonacular e Edamam, opcionais, com chave em Ajustes
- Textos da interface (português, inglês, espanhol, francês e russo): `public/js/i18n.js`
