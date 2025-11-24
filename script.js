let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("header input");
let botaoBusca = document.querySelector("#botao-busca");
let filtroContainer = document.querySelector(".filtros-container");
let botaoLimpar = document.querySelector("#botao-limpar");
let dados = [];

window.onload = async function () {
  try {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarFiltros();
    renderizarCards(dados);
  } catch (error) {
    console.error("Falha ao buscar dados:", error);
  }
};

campoBusca.addEventListener("input", () => {
  if (campoBusca.value.length > 0) {
    botaoLimpar.style.display = "block";
  } else {
    botaoLimpar.style.display = "none";
  }
});

botaoLimpar.addEventListener("click", () => {
  campoBusca.value = "";
  botaoLimpar.style.display = "none";
  renderizarCards(dados);
  campoBusca.focus();
});

campoBusca.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    iniciarBusca();
  }
});

function iniciarBusca() {
  const termoBusca = campoBusca.value.toLowerCase();
  const dadosFiltrados = dados.filter((dado) => {
    const nomeMatch = dado.nome.toLowerCase().includes(termoBusca);
    const descricaoMatch = dado.descricao.toLowerCase().includes(termoBusca);
    const tagsMatch = dado.tags.some((tag) =>
      tag.toLowerCase().includes(termoBusca)
    );

    return nomeMatch || descricaoMatch || tagsMatch;
  });

  renderizarCards(dadosFiltrados);
}

function renderizarCards(listaDados) {
  cardContainer.innerHTML = "";

  if (listaDados.length === 0) {
    cardContainer.innerHTML = `
            <div class="sem-resultados">
                <p>Nenhum resultado encontrado para "${campoBusca.value}"</p>
            </div>
        `;
    return;
  }

  listaDados.forEach((dado, i) => {
    let article = document.createElement("article");
    article.classList.add("card");
    article.style.animation = `fadeInSlide 0.5s ease-out forwards`;
    article.style.animationDelay = `${i * 0.05}s`;
    article.style.opacity = "0";

    let tagsHTML = dado.tags
      .map((tag) => `<span class="tag-badge">#${tag}</span>`)
      .join(" ");

    article.innerHTML = `
            <h2>${dado.nome}</h2>
            <div class="tags-container">${tagsHTML}</div>
            <p><strong>Criado em:</strong> ${dado.data_criacao}</p>
            <p>${dado.descricao}</p>
            <a href="${dado.link_oficial}" target="_blank">Saiba mais</a>
        `;
    cardContainer.appendChild(article);
  });
}

function renderizarFiltros() {
  filtroContainer.innerHTML = "";

  const categorias = [
    "Frontend",
    "Backend",
    "Framework",
    "Mobile",
    "DevOps",
    "Banco de Dados",
  ];

  const botaoTodos = document.createElement("button");
  botaoTodos.textContent = "Mostrar Todos";
  botaoTodos.classList.add("filtro-btn", "active");
  botaoTodos.onclick = () => {
    renderizarCards(dados);
    document
      .querySelectorAll(".filtro-btn")
      .forEach((btn) => btn.classList.remove("active"));
    botaoTodos.classList.add("active");
  };
  filtroContainer.appendChild(botaoTodos);

  categorias.forEach((categoria) => {
    const botaoCategoria = document.createElement("button");
    botaoCategoria.textContent = categoria;
    botaoCategoria.classList.add("filtro-btn");
    botaoCategoria.onclick = () => {
      let dadosFiltrados;
      if (categoria === "Mobile") {
        const tagsMobile = [
          "desenvolvimento mobile",
          "mobile",
          "android",
          "apple",
        ];
        dadosFiltrados = dados.filter((dado) =>
          dado.tags.some((tag) => tagsMobile.includes(tag.toLowerCase()))
        );
      } else {
        const tagFiltro = categoria.toLowerCase();
        dadosFiltrados = dados.filter((dado) => dado.tags.includes(tagFiltro));
      }

      renderizarCards(dadosFiltrados);
      document
        .querySelectorAll(".filtro-btn")
        .forEach((btn) => btn.classList.remove("active"));
      botaoCategoria.classList.add("active");
    };
    filtroContainer.appendChild(botaoCategoria);
  });
}
