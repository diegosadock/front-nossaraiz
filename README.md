# Nossa Raiz • Projeto Social – Frontend

Angular 17 + SSR básico. MVP com páginas: Início, Blog, Fórum (simples), Loja solidária (carrinho via WhatsApp), Arrecadações (progresso mensal), Sobre e Contato.

## Como rodar

1) Instalar deps (uma vez):

```cmd
npm install
```

2) Rodar o servidor dev:

```cmd
npm start
```

Abra http://localhost:4200.

## Estrutura

- `src/app/layout/layout.component.ts`: Header, navegação, rodapé e `<router-outlet>`.
- `src/app/pages/*`: Páginas (home, blog, fórum, loja/carrinho, estoque, sobre, contato).
- `src/styles.css`: Variáveis e tema (verde/amarelo).

Coloque a logo em `src/assets/logo.png` (o header já referencia esse caminho).

## Loja solidária (MVP)

- Produtos mockados em `store.page.ts`.
- Carrinho usa localStorage (com guarda para SSR) e link do WhatsApp. Ajuste o número em `cart.page.ts` na função `whatsappUrl()`.

## Arrecadações

- `inventory.page.ts` mostra metas do mês e permite registrar contribuições. Persistência local via localStorage.

## Próximos passos sugeridos

- CMS leve para Blog (Notion, Google Sheets + API, ou Strapi/Directus no futuro).
- Fórum: autenticação simples (e-mail/Google) e threads persistidos (Firebase/Firestore é uma boa). Notificações por e-mail/WhatsApp para menções.
- Loja: catálogo de produtos vindo de planilha ou CMS, checkout transparente via Mercado Pago/PagBank/Stripe, e cálculo de frete. Pix com QR Code para doações avulsas.
- Arrecadações: página por mês com histórico, exportar para planilha, QR Code por item/meta, integração com app atual quando possível.
- Acessibilidade e SEO: open graph, sitemap, meta por rota (já usamos `title` nas rotas), imagens otimizadas.

## Build e SSR

```cmd
npm run build
```

Gera browser + server bundle com prerender. Para servir SSR:

```cmd
npm run serve:ssr:nossaraiz-front
```

## Contato

Sugestões/ajustes: abrir issues ou falar no grupo de voluntários.
