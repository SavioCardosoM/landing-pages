// Preenche contatos e botões dos modelos usando assets/config.js.
(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG;
  if (!config) return;

  function linkWhatsapp(mensagem) {
    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(mensagem)}`;
  }

  // Cada link de WhatsApp guarda a própria mensagem em data-whatsapp.
  // Sem número no config.js, o link continua escondido em vez de abrir errado.
  if (config.whatsappNumber) {
    document.querySelectorAll("[data-whatsapp]").forEach((link) => {
      link.href = linkWhatsapp(link.dataset.whatsapp);
      link.target = "_blank";
      link.rel = "noopener";
      link.hidden = false;
    });
  }

  if (config.email) {
    document.querySelectorAll("[data-email]").forEach((link) => {
      link.href = `mailto:${config.email}`;
      link.textContent = config.email;
      link.hidden = false;
    });
  }

  function criarLink(texto, href) {
    const link = document.createElement("a");
    link.className = "link";
    link.textContent = texto;
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener";
    return link;
  }

  document.querySelectorAll(".modelo[data-template]").forEach((card) => {
    const modelo = config.templates[card.dataset.template];
    if (!modelo) return;

    const acoes = document.createElement("div");
    acoes.className = "modelo__acoes";

    // O botão de compra só existe quando há um checkout de verdade
    if (modelo.checkout && modelo.checkout !== "#") {
      acoes.append(criarLink(`Comprar por ${modelo.price}`, modelo.checkout));
    }
    if (config.whatsappNumber) {
      const mensagem = `Olá! Vi o modelo ${modelo.name} no seu portfólio e quero um site assim para o meu negócio.`;
      acoes.append(criarLink("Quero um site assim", linkWhatsapp(mensagem)));
    }
    if (acoes.children.length) card.append(acoes);
  });
})();
