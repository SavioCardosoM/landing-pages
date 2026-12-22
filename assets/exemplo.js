// Usado pelas páginas de exemplos/. As marcas são fictícias, então os botões
// mostram a mensagem que o cliente enviaria em vez de abrir um WhatsApp.
(function () {
  "use strict";
  const base = new URL("../", document.currentScript.src);
  const url = (caminho) => new URL(caminho, base).href;

  const faixa = document.createElement("div");
  faixa.className = "faixa";
  faixa.innerHTML = `<a href="${url("index.html#exemplos")}">← Voltar</a><span class="faixa__texto"><span class="faixa__detalhe">Exemplo de inspiração. </span>Marca fictícia</span><a class="faixa__cta" href="${url("orcamento/")}">Quero o meu site</a>`;
  document.body.prepend(faixa);

  const aviso = document.createElement("dialog");
  aviso.className = "aviso";
  aviso.setAttribute("aria-labelledby", "aviso-titulo");
  aviso.innerHTML = `<h2 id="aviso-titulo">Aqui abriria o WhatsApp da empresa</h2><p>O cliente chegaria com esta mensagem pronta:</p><p class="aviso__msg"></p><div class="aviso__acoes"><a href="${url("orcamento/")}">Quero algo assim</a><button type="button">Continuar vendo</button></div>`;
  document.body.append(aviso);
  aviso.querySelector("button").addEventListener("click", () => aviso.close());

  window.enviarExemplo = function (mensagem) {
    aviso.querySelector(".aviso__msg").textContent = mensagem;
    aviso.showModal();
  };
  document.addEventListener("click", (e) => {
    const botao = e.target.closest("[data-msg]");
    if (botao) window.enviarExemplo(botao.dataset.msg);
  });

  const legal = document.createElement("div");
  legal.className = "exemplo-legal";
  legal.innerHTML = `<a href="${url("privacidade.html")}">Privacidade</a><a href="${url("termos.html")}">Termos</a><button type="button" data-open-cookie-settings>Cookies</button>`;
  document.body.append(legal);

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = url("assets/cookie-consent.css?v=2");
  document.head.append(css);
  const js = document.createElement("script");
  js.src = url("assets/cookie-consent.js?v=2");
  document.body.append(js);
})();
