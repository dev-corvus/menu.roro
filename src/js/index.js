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
  console.log('Botão de filtro clicado');
  // passo 3 - pegar os valores dos campos de categoria e preço
  const categoriaSelecionada = document.querySelector("#categoria").value;
  const precoMaximoSelecionado = document.querySelector("#preco").value;

  // passo 4 - para cada comidinha, verificar se ela deve ser mostrada ou escondida baseado nos filtros que a pessoa digitou
  const comidinhas = document.querySelectorAll(".comidinha");

  comidinhas.forEach(function (comidinha) {
    const categoriaComidinha = comidinha.dataset.categoria;
    const precoComidinha = comidinha.dataset.preco;

    let mostrarComidinha = true;

    const temFiltroDeCategoria = categoriaSelecionada !== "";

    const comidinhaNaoBateComFiltroDeCategoria =
      categoriaSelecionada.toLowerCase() !== categoriaComidinha.toLowerCase();

    if (temFiltroDeCategoria && comidinhaNaoBateComFiltroDeCategoria) {
      mostrarComidinha = false;
    }

    const temFiltroDePreco = precoMaximoSelecionado !== "";
    
    const comidinhaNaoBateComFiltroDePrecoMaximo =
      parseFloat(precoComidinha) > parseFloat(precoMaximoSelecionado);

    if (temFiltroDePreco && comidinhaNaoBateComFiltroDePrecoMaximo) {
      mostrarComidinha = false;
    }

    if (mostrarComidinha) {
      comidinha.classList.remove("esconder");
    } else {
      comidinha.classList.add("esconder");
    }
  });
});
