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

## Receitas da comunidade

- A pessoa preenche o formulário em "Compartilhe sua receita", no próprio site. No final, o GitHub abre com a receita já escrita e ela confirma em **Create** (precisa de conta gratuita do GitHub).
- `.github/workflows/marcar-receitas.yml` coloca os rótulos "receita" e "aguardando aprovação".
- Para publicar, adicione o rótulo **aprovada** na issue. Para tirar do site, remova o rótulo.
- O usuário e o repositório ficam em `public/config.js`.

## Fontes de receitas

- Receitas da casa: `public/data/receitas.js`
- TheMealDB, Wikibooks Cookbook (CC BY-SA) e o acervo aberto RecipeNLG (via Hugging Face; uso não comercial), sem chave
- Spoonacular e Edamam, opcionais, com chave em Ajustes
- Textos da interface (português, inglês, espanhol, francês e russo): `public/js/i18n.js`
