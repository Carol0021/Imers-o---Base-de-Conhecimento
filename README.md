# 💡 Base de Conhecimento Tech | Catálogo de Recursos

## 🌟 Visão Geral do Projeto

Este projeto é uma **Base de Conhecimento Dinâmica** desenvolvida para catalogar e organizar de forma eficiente uma vasta coleção de tecnologias, linguagens e frameworks essenciais para o desenvolvimento de software.

Com um design **Dark Mode** moderno, a aplicação foca em proporcionar uma **Experiência de Utilizador (UX) fluida** através de filtros e busca em tempo real. É um recurso de referência rápida e de estudo.



---

## ✨ Funcionalidades

O catálogo foi construído para ser uma ferramenta eficiente de referência e estudo, utilizando a seguinte lógica implementada em `script.js`:

* **Busca em Tempo Real:** Pesquisa eficiente por **Nome**, **Descrição** e **Tags** do recurso.
    * A função `iniciarBusca()` filtra os dados comparando o termo de busca (em minúsculas) com o nome, descricao e o array de tags de cada item.
* **Filtros de Categoria:** Botões interativos gerados dinamicamente pela função `renderizarFiltros()` para categorizar o conteúdo (Frontend, Backend, DevOps, etc.).
* **Design Responsivo:** O *layout* adapta-se totalmente a qualquer dispositivo (desktop, tablet e mobile) através do arquivo `responsivo.css`.
* **Dados Centralizados:** O conteúdo é carregado e gerenciado através do arquivo `data.json`, garantindo fácil manutenção e expansão.
* **Animações:** Efeitos de entrada suaves (`fadeInSlide`) aplicados aos cards na renderização para uma melhor experiência visual.

---

## 🛠️ Stack Tecnológico

O projeto é uma aplicação **Front-end** pura, utilizando o conjunto de tecnologias essenciais para o desenvolvimento web:

| Tecnologia | Função Principal | Arquivo de Referência |
| :--- | :--- | :--- |
| **HTML5** | Estrutura semântica e esqueleto da página. | `index.html` |
| **CSS3** | Estilização (Dark Mode) e definição de variáveis de cor. | `style.css` |
| **JavaScript (ES6+)** | Lógica de filtragem, busca e manipulação do DOM. | `script.js` |
| **JSON** | Fonte de dados estruturada do catálogo. | `data.json` |

---

## 🚀 Como Executar Localmente

Siga estes passos simples para rodar a aplicação no seu ambiente de desenvolvimento:

1.  **Obtenha o Código:**
    ```bash
    # Se estiver usando Git
    git clone [https://github.com/Carol0021/]
    ```
2.  **Inicie a Aplicação:**
    Basta abrir o ficheiro **`index.html`** no seu navegador (clique duplo). Recomenda-se utilizar uma extensão de servidor local (como Live Server no VS Code) para um ambiente de desenvolvimento ideal.

---

## 🤝 Contribuição e Autor

Este projeto foi desenvolvido por:

* [Seu Nome Aqui] - [Link para seu GitHub/LinkedIn]
