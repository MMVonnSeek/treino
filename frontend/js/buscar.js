// ATIVIDADE 3 — Buscar jogo por ID (gabarito)
const campoId = document.getElementById("campo-id");
const botao = document.getElementById("btn-buscar");
const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");

function mostrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = "mensagem " + tipo;
}

botao.addEventListener("click", async function() {
    resultado.innerHTML = "";
    mostrarMensagem("", "info");

    if (campoId.value === "") {
        mostrarMensagem("Digite um ID", "erro");
        return;
    }
    try {
        const resposta = await fetch(API_URL + "/jogos/" + campoId.value);

        if (resposta.status === 404) {
            mostrarMensagem("Jogo não encontrado", "erro");
            return;
        }
        const jogo = await resposta.json();

        resultado.innerHTML = `
            <h2>${jogo.titulo}</h2>
            <p>Gênero: ${jogo.genero} || "-"</p>
            <p>Preço: R$ ${jogo.preco}</p>
            <p>Plataforma (id): ${jogo.plataforma_id}</p>
        `;
    } catch (erro) {
        mostrarMensagem("API está deligada", "erro")
    }
});