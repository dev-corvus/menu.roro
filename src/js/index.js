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

  limparEstados();
  botaoFiltrar.addEventListener("click", aplicarFiltro);
});
