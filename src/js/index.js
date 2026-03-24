console.log('JS carregado');
 /*
  O que precisamos fazer? - Quando o usuário clicar no botão "Aplicar filtros", vamos filtrar as comidinhas baseado na categoria e no preço máximo selecionados
    OBJETIVO 1 - Criar a funcionalidade de filtrar as comidinhas
        passo 1 - pegar o botao de aplicar filtros do HTML e mandar pro JS
        passo 2 - escutar o clique no botão de aplicar filtros
        passo 3 - pegar os valores dos campos de categoria e preço
        passo 4 - para cada comidinha, verificar se ela deve ser mostrada ou escondida baseado nos filtros que a pessoa digitou
*/

// passo 1 - pegar o botao de aplicar filtros do HTML e mandar pro JS
const botaoFiltrar = document.querySelector(".btn-filtro");

// Ao carregar a página, remova as classes mostrar/esconder de todos os itens
document.querySelectorAll('.comidinha').forEach(function(comidinha) {
  comidinha.classList.remove('mostrar', 'esconder');
});

// passo 2 - escutar o clique no botão de aplicar filtros
botaoFiltrar.addEventListener("click", function () {
  const categoriaSelecionada = document.querySelector("#categoria").value.trim().toLowerCase();
  const precoMaximoSelecionado = document.querySelector("#preco").value.trim();

  const comidinhas = document.querySelectorAll(".comidinha");

  comidinhas.forEach(function (comidinha) {
    const categoriaComidinha = comidinha.dataset.categoria.trim().toLowerCase();
    const precoComidinha = parseFloat(comidinha.dataset.preco);

    let mostrarComidinha = true;

    // Filtro de categoria
    if (categoriaSelecionada && categoriaSelecionada !== categoriaComidinha) {
      mostrarComidinha = false;
    }

    // Filtro de preço
    const precoMaximo = parseFloat(precoMaximoSelecionado.replace(',', '.'));
    if (precoMaximoSelecionado && !isNaN(precoMaximo) && precoComidinha > precoMaximo) {
      mostrarComidinha = false;
    }

    if (mostrarComidinha) {
      comidinha.classList.remove("esconder");
    } else {
      comidinha.classList.add("esconder");
    }
  });
});
