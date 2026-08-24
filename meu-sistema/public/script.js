const form = document.getElementById("formAluno");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const resposta = await fetch("/alunos", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            nome,
            email
        })
    });

    const dados = await resposta.json();

    alert(dados.mensagem || dados.erro);

    form.reset();

    carregarAlunos();

});


async function carregarAlunos() {

    const resposta = await fetch("/alunos");

    const alunos = await resposta.json();

    const lista = document.getElementById("listaAlunos");

    lista.innerHTML = "";

    alunos.forEach((aluno) => {

        lista.innerHTML += `
            <div class="aluno">

                <strong>${aluno.nome}</strong>

                <p>${aluno.email}</p>

            </div>
        `;

    });

}


carregarAlunos();