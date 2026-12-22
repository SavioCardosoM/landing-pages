# Savio Cardoso: portfólio

Portfólio de templates de landing pages desenvolvido em HTML, CSS e JavaScript puro. O projeto demonstra modelos independentes para profissionais e negócios locais, com foco em apresentação profissional, responsividade, SEO, conversão e reutilização em trabalhos freelance.

A página principal funciona como uma galeria técnica dos templates disponíveis. Cada landing page possui sua própria estrutura de HTML e CSS, facilitando a comparação de estilos e a adaptação para novos clientes.

> Os nomes, telefones, registros profissionais, textos e imagens usados nas demonstrações são fictícios e devem ser substituídos antes da publicação comercial.

## Visão geral

O portfólio reúne um projeto para cliente, a loja **Nuance**, e layouts distintos para o mesmo nicho de terapeuta de relacionamentos:

1. **Terapeuta de relacionamentos** — visual acolhedor e natural.
2. **Ana Costa — Vínculos** — composição editorial e refinada.
3. **Clara Ribeiro — Terapia** — estética elegante em tons vinho e nude.
4. **Luísa Martins — Reconexão** — conceito acolhedor com cores quentes.
5. **Espaço Vínculo** — direção contemporânea e urbana.
6. **Beatriz Lima — Relações** — visual minimalista e clínico.

A página principal está em `index.html`. Os templates ficam dentro da pasta `templates/` e podem ser visualizados isoladamente.

## Tecnologias

- HTML5 semântico
- CSS3 com variáveis, Flexbox e Grid
- JavaScript vanilla
- Google Fonts
- SVG inline
- Imagens locais em formato WebP
- GitHub Pages para publicação, em https://saviocardoso.dev

O projeto não utiliza framework, processador CSS, jQuery, Tailwind, Bootstrap ou etapa de build.

## Estrutura de arquivos

```text
landing-pages/
├── index.html
├── orcamento/
│   └── index.html       # formulário de orçamento, envia pelo WhatsApp
├── assets/
│   ├── config.js        # WhatsApp, e-mail, preços e links de compra
│   ├── gallery.js
│   ├── style.css
│   └── img/
├── templates/
│   ├── terapeuta-relacionamentos/
│   │   ├── img/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── script.js
│   ├── psicologa-vinculos-editorial/
│   ├── terapia-relacoes-elegante/
│   ├── terapeuta-reconexao/
│   ├── espaco-relacional/
│   └── relacoes-conscientes/
├── LICENSE.md
├── DATA_LICENSE.md
├── ASSET_LICENSES.md
└── README.md
```
