//  author:Anilton Tavares
function hojeEmTexto() {
  return new Date().toISOString().slice(0, 10);
}

// A partir daqui, o código é vosso.



// constantes que vao permanecer com os mesmos valores
const PRECO_ADULTO = 2500;
const PRECO_CRIANCA = 1500;
const MAXIMO_PESSOAS = 10;

// declarando todos os campos
const formulario = document.querySelector("#formulario");
const campoNome = document.querySelector("#nome");
const campoEmail = document.querySelector("#email")

const campoTelefone = document.querySelector("#telefone");
const campoData = document.querySelector("#data")

const campoAdultos = document.querySelector("#adultos");
const campoCriancas = document.querySelector("#criancas");

const campoEncontro = document.querySelector("#encontro")
const campoComentarios = document.querySelector("#comentarios");
const campoTermos = document.querySelector("#termos")

// declarando todos os erros
const erroNome = document.querySelector("#erro-nome");
const erroEmail = document.querySelector("#erro-email")

const erroTelefone = document.querySelector("#erro-telefone");
const erroData = document.querySelector("#erro-data")

const erroAdultos = document.querySelector("#erro-adultos");
const erroCriancas = document.querySelector("#erro-criancas")
const erroEncontro = document.querySelector("#erro-encontro");
const erroTermos = document.querySelector("#erro-termos");


// Outros elementos da página
const contador = document.querySelector("#contador");
const totalPagar = document.querySelector("#total");

const mensagem = document.querySelector("#mensagem");
const listaInscricoes = document.querySelector("#lista-inscricoes");
const semInscricoes = document.querySelector("#sem-inscricoes");

// O array onde guardamos as inscrições
const inscricoes = [];

// ==========================================================================
// PASSO 2: Uma função de validação para cada regra
// Cada função recebe o valor e devolve a mensagem de erro.
// Se estiver tudo certo, devolve "" (texto vazio).
// ==========================================================================

// Regra 1: nome com pelo menos 3 letras (trim tira os espaços do início e do fim)
function validarNome(valor) {
  if (valor.trim().length < 3) {
    return "Escrevam o nome completo (pelo menos 3 letras).";
  }
  return "";
}

// Regra 2: e-mail
function validarEmail(valor) {
  if (valor === "") {

    return "Escrevaa o e-mail.";
  }
  if (valor.includes(" ")) {

    return "O e-mail não pode ter espacos.";
  }

  //sterminar posicao de arroba e ponto 
  const posicaoArroba = valor.indexOf("@");

  const posicaoPonto = valor.lastIndexOf(".");

  // tem de ter um caracter antes do  "@",,,,
  if (posicaoArroba < 1) {
    return "O e-mail tem de ter um @ letra antes  (ex.: ana@exemplo.cv).";
  }

  // Tem de haver um ponto depois do "@"
  if (posicaoPonto < posicaoArroba + 2) {
    return "Falta um ponto depois do @, com letra entre eles(ex.: ana@exemplo.cv).";
  }

  // Tem de ter  pelomenos uma letra depois do ponto
  if (posicaoPonto === valor.length - 1) {
    return "Falta texto depois do ponto (ex.: .cv).";
  }

  return "";
}

//  telefone com 7 algarismos
function validarTelefone(valor) {
  if (valor.length !== 7) {
    return "O telefone tem de ter exatamente 7 algarismos.";
  }
  //  tem de ser "0" e "9".
  for (const letra of valor) {
    if (letra < "0" || letra > "9") {
      return "O telefone só pode ter algarismos.";
    }
  }
  return "";
}

// escolher data  
function validarData(valor) {
  if (valor === "") {
    return "Escolham a data do passeio.";
  }
  if (valor < hojeEmTexto()) {
    return "A data não pode ser no passado.";
  }
  return "";
}

// adultos numeross inteiro de 1 a 10
function validarAdultos(valor) {

  //se estiveer vazio terá esse recadinho aqui:
  if (valor.trim() === "") {

    return "Escreva o número de adultos  a participar."
  }
  const numero = Number(valor);
  if (!Number.isInteger(numero)) {

    return "O número de adultos tem de ser inteiro ."
  }
  if (numero < 1 || numero > MAXIMO_PESSOAS) {

    return "O número de adultos deve ser entre  1 e 10."
  }
  return "";
}

// crincas e adultos juntos nao podem passar de 10
function validarCriancas(valor, valorAdultos) {
  if (valor.trim() === "") {

    return "Escrevam o número de crianças (pode ser 0).";
  }
  const numero = Number(valor);
  if (!Number.isInteger(numero)) {

    return "O número de crianças tem de ser inteiro (sem vírgulas).";
  }
  if (numero < 0 || numero > MAXIMO_PESSOAS) {

    return "O número de crianças tem de ser entre 0 e 10.";
  }
  // ira somar se tudo estiver ok
  if (validarAdultos(valorAdultos) === "") {

    const soma = Number(valorAdultos) + numero;
    if (soma > MAXIMO_PESSOAS) {
      return "Adultos mais crianças não pode passar de 10 pessoas.";
    }
  }
  return "";
}

//ponto de encontro
function validarEncontro(valor) {
  if (valor === "") {
    return "Escolha o ponto de encontro.";
  }
  return "";
}

// Regra 8: condições (a caixa tem de estar marcada)
function validarTermos(marcada) {
  if (marcada === false) {
    return "Têm de aceitar as condições do passeio ou vai ficar.";
  }
  return "";
}


// Mostrar ou apagar o erro de um campo


// aqui fica  tanto campo, como parágrafo do erro e o texto do erro e ira Devolver true se o campo está certo e false se nao estiver

function mostrarErro(campo, paragrafoErro, texto) {

  //se  o texto for "", o parágrafo fica vazio

  paragrafoErro.textContent = texto;

  if (texto === "") {
    // se estiver  certo tiramos o aria-invalio

    campo.removeAttribute("aria-invalid")
    return true;
  }

  // se estiver errado  damos a area por invalido 

  campo.setAttribute("aria-invalid", "true")

  return false;
}

// Uma função "verificar" para cada campo sedno que Cada uma vai validar o campo e mostrar os erros.


function verificarNome() {

  return mostrarErro(campoNome,
     erroNome,
      validarNome(campoNome.value));
}

function verificarEmail() {
  return mostrarErro(campoEmail,
    erroEmail, 
    validarEmail(campoEmail.value));
}

function verificarTelefone() {
  return mostrarErro(
    campoTelefone,
    erroTelefone,
    validarTelefone(campoTelefone.value),
  );
}

function verificarData() {
  return mostrarErro(campoData,
     erroData,
      validarData(campoData.value));
}

function verificarAdultos() {
  return mostrarErro(
    campoAdultos,
    erroAdultos,
    validarAdultos(campoAdultos.value),
  );
}

function verificarCriancas() {
  return mostrarErro(
    campoCriancas,
    erroCriancas,
    validarCriancas(campoCriancas.value, campoAdultos.value),
  );
}

function verificarEncontro() {
  return mostrarErro(
    campoEncontro,
    erroEncontro,
    validarEncontro(campoEncontro.value),
  );
}

function verificarTermos() {
  return mostrarErro(
    campoTermos,
    erroTermos,
    validarTermos(campoTermos.checked),
  );
}

// funcoes de  Preço e contador

function atualizarPreco() {
  // numeros errados fica assim ; "—"

  const adultosCertos = validarAdultos(campoAdultos.value) === "";
  const criancasCertas =validarCriancas(campoCriancas.value, campoAdultos.value) === "";


  if (adultosCertos === false || criancasCertas === false) {
    totalPagar.textContent = "—";
    return;
  }

  const adultos = Number(campoAdultos.value);

  const criancas = Number(campoCriancas.value);

  // Preço caso o cliente nao tenah  desconto
  let total = adultos * PRECO_ADULTO + criancas * PRECO_CRIANCA;

  // 5 ou mais pessoas havera cerca de 10% de desconto 
  if (adultos + criancas >= 5) {
    total = total * 0.9;
  }

  //  arredondar para um número inteiro
  totalPagar.textContent = Math.round(total);
}




// lista de inscrições


function desenharLista() {
  // Apagamos tudo o que estava na lista
  listaInscricoes.textContent = "";

  // inscrição do array vai ter um <li> por ser lista
  for (let i = 0; i < inscricoes.length; i++) {

    const inscricao = inscricoes[i];
    const pessoas = inscricao.adultos + inscricao.criancas

    const item = document.createElement("li")
    
    item.textContent = inscricao.nome + ": " + pessoas +   " pessoa(s), " + inscricao.data +     ", " +  inscricao.encontro + ", " +inscricao.total + " escudos ";
     

    // inserir um botao de remover no document
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = "Remover";
    botao.addEventListener("click", function () {
      removerInscricao(i);
    });

    item.appendChild(botao);
    listaInscricoes.appendChild(item);
  }

// caso a lista estiver vazia vai ter uma frase de que n tem inscricao, ja consta no html

  if (inscricoes.length === 0) {

    semInscricoes.hidden = false;
  } else {

    semInscricoes.hidden = true;
  }
}


// Eventos


// enviar o formulário 
formulario.addEventListener("submit", function (evento) {

  // O formulário n vai ser enviado pq nao temos backend nem nada e por isso usamos o default
  evento.preventDefault();
  mensagem.textContent = "";

  // caso clique em enviar todos os erros vao ser expostos de uma só vez caso existam
  const nomeCerto = verificarNome();
  const emailCerto = verificarEmail();
  const telefoneCerto = verificarTelefone();
  const dataCerta = verificarData();
  const adultosCertos = verificarAdultos();
  const criancasCertas = verificarCriancas();
  const encontroCerto = verificarEncontro();
  const termosCertos = verificarTermos();

  // se  occorrer erros o browser irá focar no primeiro campo  se vai seguir por ordem até chegar ao final, caso nao tenha erro no primeiro campo vai pro primeiro errdado até o ultimo
  if (nomeCerto === false) {
    campoNome.focus();
    return;
  }
  if (emailCerto === false) {

    campoEmail.focus();
    return;
  }
  if (telefoneCerto === false) {

    campoTelefone.focus();
    return;
  }
  if (dataCerta === false) {

    campoData.focus();
    return;
  }
  if (adultosCertos === false) {

    campoAdultos.focus();
    return;
  }
  if (criancasCertas === false) {

    campoCriancas.focus();
    return;
  }
  if (encontroCerto === false) {

    campoEncontro.focus();
    return;
  
  }
  if (termosCertos === false) {

    campoTermos.focus();
    return;
  }

  
  
  // gurdando numeros para calcular o total
  const adultos = Number(campoAdultos.value);
  const criancas = Number(campoCriancas.value);
  const total = Number(totalPagar.textContent);

  // os dados dessas inscricoes vao ficar nesse objeto
  const inscricao = {
    nome: campoNome.value.trim(),
    email: campoEmail.value,
    telefone: campoTelefone.value,
    data: campoData.value,
    adultos: adultos,
    criancas: criancas,
    encontro: campoEncontro.value,
    comentarios: campoComentarios.value,
    total: total,
  };

  // Acrescentamos ao array e desenhando a lista
  inscricoes.push(inscricao);
  desenharLista();

  // Mensagem de sucesso
  mensagem.textContent =
    "Obrigado, " + inscricao.nome + "! A inscrição foi registada.";

  // Limpamos o formulário e acertamos o preço e o contador
  formulario.reset();
  atualizarPreco();
  atualizarContador();
});

// -usar o blur para validar o campo enquanto digita
campoNome.addEventListener("blur", verificarNome)

campoEmail.addEventListener("blur", verificarEmail)

campoTelefone.addEventListener("blur", verificarTelefone)

campoData.addEventListener("blur", verificarData)

campoAdultos.addEventListener("blur", verificarAdultos)

campoCriancas.addEventListener("blur", verificarCriancas)

campoEncontro.addEventListener("blur", verificarEncontro)

campoTermos.addEventListener("blur", verificarTermos)



// Adultos e criancas validam e também mudam o preço o tempo todo conforme o cliente agir

campoAdultos.addEventListener("input", function () {

  verificarSeJaTemErro(campoAdultos, verificarAdultos)

  verificarSeJaTemErro(campoCriancas, verificarCriancas)
  atualizarPreco();
});
campoCriancas.addEventListener("input", function () {

  verificarSeJaTemErro(campoCriancas, verificarCriancas)

  verificarSeJaTemErro(campoAdultos, verificarAdultos);
  atualizarPreco();
});

// ao abrir a pagina ou recarregar
atualizarPreco();
atualizarContador();
desenharLista();

