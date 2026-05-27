const form = document.getElementById("formEndereco");

const cep = document.getElementById("cep");
const logradouro = document.getElementById("logradouro");
const numero = document.getElementById("numero");
const uf = document.getElementById("uf");

cep.addEventListener("input", () => {

  let valor = cep.value.replace(/\D/g, "");

  valor = valor.replace(/(\d{5})(\d)/, "$1-$2");

  cep.value = valor;

});

uf.addEventListener("input", () => {

  uf.value = uf.value.toUpperCase();

});

form.addEventListener("submit", (event) => {

  event.preventDefault();

  const regexCEP = /^(\d{5})-(\d{3})$/;

  const regexUF = /^[A-Z]{2}$/;

  if (cep.value.trim() === "") {
    alert("O CEP é obrigatório");
    return;
  }

  if (!regexCEP.test(cep.value)) {
    alert("CEP inválido");
    return;
  }

  if (logradouro.value.trim() === "") {
    alert("O logradouro é obrigatório");
    return;
  }

  if (logradouro.value.trim().length < 5) {
    alert("Logradouro deve possuir no mínimo 5 caracteres");
    return;
  }

  if (numero.value.trim() === "") {
    alert("O número é obrigatório");
    return;
  }

  if (!/^\d+$/.test(numero.value)) {
    alert("Número deve conter apenas dígitos numéricos");
    return;
  }

  if (uf.value.trim() === "") {
    alert("A UF é obrigatória");
    return;
  }

  if (!regexUF.test(uf.value)) {
    alert("UF inválida");
    return;
  }

  alert("Endereço cadastrado com sucesso");

});