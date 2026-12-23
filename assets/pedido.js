// Sacola usada pelos exemplos de comida. A página define ITENS = [{nome, preco}]
// e marca os botões com data-por="índice".
(function () {
  "use strict";
  const { itens, entrega } = window.LOJA;
  const q = itens.map(() => 0);
  const rs = (v) => "R$ " + v.toFixed(2).replace(".", ",");
  const barra = document.createElement("div");
  barra.className = "barra";
  barra.hidden = true;
  barra.innerHTML = '<span aria-live="polite"><b></b><small></small></span><button type="button">Ver pedido</button>';
  const jan = document.createElement("dialog");
  jan.className = "pedido";
  jan.setAttribute("aria-labelledby", "pedido-t");
  jan.innerHTML = `<form><h2 id="pedido-t">Seu pedido</h2><ul></ul>
    <fieldset aria-label="Como você quer receber">${entrega.map((e, i) => `<label><input type="radio" name="modo" value="${i}" ${i ? "" : "checked"}>${e.nome}</label>`).join("")}</fieldset>
    <label class="campo">Seu nome<input name="nome" autocomplete="off" required></label>
    <label class="campo" id="pedido-end">Endereço com número e bairro<input name="end" autocomplete="off"></label>
    <label class="campo">Pagamento<select name="pag"><option>Pix</option><option>Cartão</option><option>Dinheiro</option></select></label>
    <label class="campo">Observação<input name="obs" autocomplete="off" placeholder="Ex.: sem cebola"></label>
    <p class="soma"><span id="pedido-taxa"></span><span id="pedido-total"></span></p>
    <button class="envia">Mandar pelo WhatsApp</button><button class="fecha" type="button">Escolher mais itens</button></form>`;
  document.body.append(barra, jan);
  const f = jan.querySelector("form"), lista = jan.querySelector("ul");
  const modo = () => entrega[+f.modo.value];
  const soma = () => q.reduce((s, n, i) => s + n * itens[i].preco, 0);

  function pinta() {
    const n = q.reduce((a, b) => a + b, 0), m = modo();
    barra.hidden = !n;
    document.body.style.paddingBottom = n ? "80px" : "";
    barra.querySelector("b").textContent = rs(soma());
    barra.querySelector("small").textContent = n + (n === 1 ? " item" : " itens");
    document.querySelectorAll("[data-por]").forEach((b) => {
      const c = q[+b.dataset.por];
      b.textContent = c ? `${c} no pedido` : "Adicionar";
      b.classList.toggle("tem", !!c);
    });
    lista.innerHTML = itens.map((it, i) => q[i] ? `<li><span>${it.nome}</span><span class="qt"><button type="button" data-m="${i}" data-d="-1" aria-label="Tirar ${it.nome}">−</button><output>${q[i]}</output><button type="button" data-m="${i}" data-d="1" aria-label="Mais ${it.nome}">+</button></span><b>${rs(it.preco * q[i])}</b></li>` : "").join("");
    const end = jan.querySelector("#pedido-end");
    end.hidden = !m.endereco;
    end.style.display = m.endereco ? "" : "none";
    f.end.required = !!m.endereco;
    jan.querySelector("#pedido-taxa").textContent = m.taxa ? `Total com entrega de ${rs(m.taxa)}` : "Total";
    jan.querySelector("#pedido-total").textContent = rs(soma() + (m.taxa || 0));
    if (!n && jan.open) jan.close();
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-por]");
    if (b) { q[+b.dataset.por]++; pinta(); }
  });
  lista.addEventListener("click", (e) => {
    const b = e.target.closest("[data-m]");
    if (!b) return;
    q[+b.dataset.m] += +b.dataset.d;
    pinta();
    lista.querySelector(`[data-m="${b.dataset.m}"][data-d="${b.dataset.d}"]`)?.focus();
  });
  f.addEventListener("change", pinta);
  barra.querySelector("button").addEventListener("click", () => jan.showModal());
  jan.querySelector(".fecha").addEventListener("click", () => jan.close());
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const m = modo();
    jan.close();
    window.enviarExemplo([`Oi! Sou ${f.nome.value.trim()} e quero pedir:`, ...itens.map((it, i) => q[i] ? `${q[i]}x ${it.nome}` : "").filter(Boolean), "", `Total: ${rs(soma() + (m.taxa || 0))}`, m.endereco ? `Entregar em: ${f.end.value.trim()}` : m.nome, `Pagamento: ${f.pag.value}`, f.obs.value.trim() && `Obs.: ${f.obs.value.trim()}`].filter((x, i) => x || i).join("\n").trim());
  });
  pinta();
})();
