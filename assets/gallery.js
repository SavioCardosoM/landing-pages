// Preenche os contatos usando assets/config.js.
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
})();
