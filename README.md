# LiamGuedes Softworks · liamguedes.com

Site pessoal e de serviços freelance de Willian Cunha (LiamGuedes). Uma página, bilíngue (PT/EN), HTML/CSS/JS puro, sem build e sem dependências.

## Estrutura

- `index.html`: página inteira (estilos e animações inline). Os textos em português ficam no HTML.
- `i18n.js`: troca PT/EN. As traduções em inglês ficam no objeto `EN`.
- `img/`: ícones dos apps em que trabalhei (Itaú, iti, Itaú Empresas, Domino's, Porto).
- `robots.txt`, `sitemap.xml`, `CNAME` e `.nojekyll` para o GitHub Pages com o domínio liamguedes.com.

O idioma é detectado pelo navegador, a escolha fica salva, e o link aceita `?lang=en` ou `?lang=pt`. As animações respeitam a opção "reduzir movimento" do sistema.

## Rodar localmente

```sh
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar no GitHub Pages

1. Faça push na branch `main`.
2. Em Settings > Pages, escolha "Deploy from a branch", com a branch `main` e a pasta `/ (root)`.
3. Em Settings > Pages > Custom domain, confirme `liamguedes.com` e marque "Enforce HTTPS" quando liberar.
4. No registrador do domínio, crie estes registros DNS:
   - `A` para `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` para `www`: `liamguedes.github.io`
