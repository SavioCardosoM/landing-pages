# Savio Cardoso: site e portfólio

Site de apresentação em HTML, CSS e JavaScript puro, publicado em https://saviocardoso.dev.

## O que tem aqui

- **Página inicial:** projeto da loja [Nuance](https://uzenuance.com.br), serviços com preços e exemplos de inspiração.
- **Formulário de orçamento** (`orcamento/`): monta a mensagem e abre o WhatsApp. Não guarda dados.
- **Exemplos** (`exemplos/`): sete páginas com marcas fictícias, cada uma com visual e interação próprios.

| Exemplo | Interação |
|---|---|
| Cardápio digital | colocar itens na grelha e ver o total |
| Hamburgueria | montar o burger e ver o preço |
| Advocacia | escolher a situação e ver os documentos |
| Dentista | tocar no dente que incomoda |
| Energia solar | arrastar o valor da conta de luz |
| Barbearia | escolher serviço, dia e horário |
| Pet shop | escolher o porte e ver o preço |

## Estrutura

```text
landing-pages/
├── index.html
├── orcamento/index.html
├── exemplos/<nicho>/index.html   # cada página tem o próprio CSS e JS
├── assets/
│   ├── config.js                 # WhatsApp e e-mail
│   ├── exemplo.css e exemplo.js  # faixa e aviso usados nos exemplos
│   ├── gallery.js, style.css
│   └── img/
├── privacidade.html, termos.html
└── LICENSE.md, DATA_LICENSE.md, ASSET_LICENSES.md
```

Não há etapa de build. Ao mudar um CSS ou JS, aumente o `?v=` nas páginas que o usam.
