let cardContainer = document.querySelector(".card-container");
let searchInput = document.querySelector("#searchInput");
let dados = [];

async function iniciarBusca() {
    try {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados);

        searchInput.addEventListener("input", () => {
            const termoBuscado = searchInput.value.toLowerCase();
            const dadosFiltrados = dados.filter(dado => 
                dado.nome.toLowerCase().includes(termoBuscado) || 
                dado.descricao.toLowerCase().includes(termoBuscado)
            );
            renderizarCards(dadosFiltrados);
        });
    } catch (error) {
        console.error("Erro ao buscar ou processar os dados:", error);
    }
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${dado.nome}</h2>
            <p>${dado.descricao}</p>
            <a href="${dado.link}" target="_blank">Saiba mais</a>`;
        cardContainer.appendChild(article);
    }
}

iniciarBusca();
