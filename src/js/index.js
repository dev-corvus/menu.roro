document.addEventListener("DOMContentLoaded", function () {
  console.log("JS carregado");
  const botaoFiltrar = document.querySelector(".button");
  const selectCategoria = document.querySelector("#categoria");
  const comidinhas = document.querySelectorAll(".comidinha");
  const mensagem = document.querySelector("#sem-resultados");

  function limparEstados() {
    comidinhas.forEach(function (comidinha) {
      comidinha.classList.remove("mostrar", "esconder");
    });
    if (mensagem) {
      mensagem.classList.add("esconder");
    }
  }

  function aplicarFiltro() {
    const categoriaSelecionada = (selectCategoria?.value || "").trim().toLowerCase();

    let algumVisivel = false;

    comidinhas.forEach(function (comidinha) {
      const categoriaComidinha = (comidinha.dataset.categoria || "").trim().toLowerCase();
      const atendeCategoria = !categoriaSelecionada || categoriaSelecionada === categoriaComidinha;

      if (atendeCategoria) {
        comidinha.classList.remove("esconder");
        algumVisivel = true;
      } else {
        comidinha.classList.add("esconder");
      }
    });
    
    if (mensagem) {
      mensagem.classList.toggle("esconder", algumVisivel);
    }

    console.log("Filtro aplicado", { categoriaSelecionada, algumVisivel });
  }

  if (!botaoFiltrar || !selectCategoria || comidinhas.length === 0) {
    console.error("JS (filtro) não encontrado: ", { botaoFiltrar, selectCategoria, comidinhas: comidinhas.length });
    return;
  }

  // Modal de produto
  const modal = document.getElementById("productModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalImage = document.getElementById("modalImage");
  const modalPrice = document.getElementById("modalPrice");
  const modalDescription = document.getElementById("modalDescription");
  const modalOrderLink = document.getElementById("modalOrderLink");
  const modalClose = document.getElementById("modalClose");
  const chasCheckbox = document.getElementById("chas");

  let basePrice = 0;

  function parsePrice(priceText) {
    // Remove "R$ " and replace "," with "." to parse as float
    return parseFloat(priceText.replace("R$ ", "").replace(",", "."));
  }

  function formatPrice(price) {
    return `R$ ${price.toFixed(2).replace(".", ",")}`;
  }

  function updatePrice() {
    let currentPrice = basePrice;
    if (!chasCheckbox.checked) {
      currentPrice -= 7;
    }
    modalPrice.textContent = formatPrice(currentPrice);
  }

  // Add event listener for chás checkbox
  chasCheckbox.addEventListener("change", updatePrice);

  function fecharModal() {
    if (!modal) return;
    modal.classList.add("esconder");
  }

  function abrirModal(item) {
    if (!modal || !item) return;

    const nome = item.querySelector(".nome")?.textContent.trim() || "Produto";
    const descricao = item.querySelector(".descricao")?.textContent.trim() || "Sem descrição";
    const precoText = item.querySelector(".preco")?.textContent.trim() || "R$ 0,00";
    const categoria = item.dataset.categoria || "";
    const imagem = item.querySelector("img")?.src || "";
    const whatsappLink = item.querySelector(".btn-comprar")?.href || "#";

    basePrice = parsePrice(precoText);

    modalTitle.textContent = nome;
    modalImage.src = imagem;
    modalImage.alt = nome;
    modalPrice.textContent = precoText;
    modalDescription.textContent = descricao;
    modalOrderLink.href = whatsappLink;

    // Reset checkbox to checked
    chasCheckbox.checked = true;

    modal.classList.remove("esconder");

    // Update price display
    updatePrice();
  }

  comidinhas.forEach(function (comidinha) {
    // abrir modal ao clicar em qualquer parte da comidinha
    function handleProductClick(event) {
      event.preventDefault();
      abrirModal(comidinha);
    }

    comidinha.style.cursor = "pointer";
    comidinha.addEventListener("click", handleProductClick);
  });

  modalClose.addEventListener("click", fecharModal);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      fecharModal();
    }
  });

  limparEstados();
  botaoFiltrar.addEventListener("click", aplicarFiltro);
});
