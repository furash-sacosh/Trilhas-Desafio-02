const telefone = document.getElementById("telefone");
const email = document.getElementById("email");
const cpf = document.getElementById("cpf");
const nascimento = document.getElementById("nascimento");


const erroTelefone = document.getElementById("erro-telefone");
const erroEmail = document.getElementById("erro-email");
const erroCpf = document.getElementById("erro-cpf");
const erroNascimento = document.getElementById("erro-nascimento");


function validarTelefone() {
    const valor = telefone.value.trim();

    const numero = valor.replace(/[\s()-]/g, "");

    if (valor === "") {
        erroTelefone.textContent = "Digite seu telefone";
    } else if (!/^\d{10,11}$/.test(numero)) {
        erroTelefone.textContent = "Insira um telefone válido";
    } else {
        erroTelefone.textContent = "";
    }
}


function validarEmail() {
    const valor = email.value.trim();

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (valor === "") {
        erroEmail.textContent = "Digite seu e-mail";
    } else if (!formatoEmail.test(valor)) {
        erroEmail.textContent = "Insira um e-mail válido";
    } else {
        erroEmail.textContent = "";
    }
}


function validarCPF() {
    const valor = cpf.value.replace(/\D/g, "");

    if (valor === "") {
        erroCpf.textContent = "Digite seu CPF";
        return;
    }

    if (valor.length !== 11 || /^(\d)\1{10}$/.test(valor)) {
        erroCpf.textContent = "Insira um CPF válido";
        return;
    }

    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(valor[i]) * (10 - i);
    }

    let resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    if (resto !== Number(valor[9])) {
        erroCpf.textContent = "Insira um CPF válido";
        return;
    }

    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(valor[i]) * (11 - i);
    }

    resto = (soma * 10) % 11;

    if (resto === 10) {
        resto = 0;
    }

    if (resto !== Number(valor[10])) {
        erroCpf.textContent = "Insira um CPF válido";
    } else {
        erroCpf.textContent = "";
    }
}


function validarData() {
    const valor = nascimento.value;

    if (valor === "") {
        erroNascimento.textContent = "Informe sua data de nascimento";
        return;
    }

    const partes = valor.split("-");

    const ano = Number(partes[0]);
    const mes = Number(partes[1]);
    const dia = Number(partes[2]);

    const data = new Date(ano, mes - 1, dia);

    if (
        data.getFullYear() !== ano ||
        data.getMonth() !== mes - 1 ||
        data.getDate() !== dia
    ) {
        erroNascimento.textContent = "Insira uma data válida";
        return;
    }

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (data > hoje) {
        erroNascimento.textContent = "A data não pode ser no futuro";
    } else {
        erroNascimento.textContent = "";
    }
}


telefone.addEventListener("blur", validarTelefone);
email.addEventListener("blur", validarEmail);
cpf.addEventListener("blur", validarCPF);
nascimento.addEventListener("blur", validarData);


telefone.addEventListener("input", validarTelefone);
email.addEventListener("input", validarEmail);
cpf.addEventListener("input", validarCPF);
nascimento.addEventListener("input", validarData);
