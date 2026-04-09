const form = document.getElementById("formDoacao");
const mensagem = document.getElementById("mensagem");

let doadores = [];

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const idade = parseInt(document.getElementById("idade").value);
    const peso = parseFloat(document.getElementById("peso").value);
    const tipoSanguineo = document.getElementById("tipoSanguineo").value;
    const telefone = document.getElementById("telefone").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();

    if (!nome.includes(" ")) {
        return mostrarErro("Digite nome e sobrenome.");
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValido.test(email)) {
        return mostrarErro("Email inválido.");
    }

    if (idade < 16) {
        return mostrarErro("Idade mínima é 16 anos.");
    }

    if (peso < 50) {
        return mostrarErro("Peso mínimo é 50kg.");
    }

    if (tipoSanguineo === "") {
        return mostrarErro("Selecione o tipo sanguíneo.");
    }

    const telefoneValido = /^[0-9]+$/;
    if (!telefoneValido.test(telefone)) {
        return mostrarErro("Telefone deve conter apenas números.");
    }

    if (!nome || !email || !idade || !peso || !telefone || !cidade || !estado) {
        return mostrarErro("Todos os campos são obrigatórios.");
    }

    const doador = {
        nome,
        email,
        idade,
        peso,
        tipoSanguineo,
        telefone,
        cidade,
        estado
    };


    doadores.push(doador);

    console.log(doadores);

    mensagem.style.color = "green";
    mensagem.textContent = "Cadastro realizado com sucesso!";

    form.reset();
});

function mostrarErro(msg) {
    mensagem.style.color = "red";
    mensagem.textContent = msg;
}