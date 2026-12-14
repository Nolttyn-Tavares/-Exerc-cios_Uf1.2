const MAXIMO_PESSOAS = 8;
const PESSOA_COM_SINAL = 5;
const SINAL_POR_PESSOA = 200;
const MAXIMO_OSERVACOES = 150;

const reservas=[];
const formulario = document.querySelector("#reserva");
const campoNome = document.querySelector("#nome");
const campoTelefone = document.querySelector("#telefone");
const campoData =document.querySelector("#data");
const campoHora = document.querySelector("#hora");
const campoNumeroPessoas = document.querySelector("#pessoas");
const campoEmail = document.querySelector("#email");
const campoObservacoes =document.querySelector("#observacoes");
const campoAceito =document.querySelector("#Aceito");

const textoSinal = document.querySelector("#sinal");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const listaReservas =document.querySelector("#lista-reservas");
const semReservas =document.querySelector("#sem-reservas");

formulario.addEventListener("submit", (evento) => {
     evento.preventDefault();

     console.log(`Nome: ${campoNome.value}`);
    });

        function validarNome(nome) {
        if (nome.trim().length < 3) {
            return "Nome Invalido! Insira um nome e tenta novamente.";
    }
    return "";
    }

    function validarTelefonr(telefone) {
      if (telefone.trim().length !== 7) {
        return `Telefone Invalida! O numero de telefone deve conter 7 digitos`;
      }
      return""; 
    }
    function validarEmail(emailInserido){
      const email= emailInserido.trim();toLowerCase();
  
      if(email===0){
        return"";
      }

      const arroba=email.indexOf("@");

      if(arroba<1|| arroba===email.linght-1|| email.incluides(" ")){ return"Escreva um email valido. E.g.:exemplo.com";

      

  
    }
    return"";

    function hojeEmTexto(){
      return new Date().toISOString().slice(0,10);
    }
  }

function validarData(data){
  if(data===""){
    return"A nao ser que tenhas uma maquina do tempo , escolha uma data apartir do dia de hoje.";
  }
  return"";

}
function validarHora(hora){
  if(hora===""){
    return"Escolham a hora.";
  }
  return"";
}

function numeroDePessoasValido(numero){
  if(numero<1 ||numero>MAXIMO_PESSOAS || Number.isNaN(numero)){
  return  `o numero de pessoas deve estar entre 1 e ${MAXIMO_PESSOAS

  }`
  }
  return"";
};

function observacoesValidas(observacoes){
  if(observacoes.length>MAXIMO_OSERVACOES){
    return`As observacoes excedem o limite de ${MAXIMO_OSERVACOES}carateres`;

  }
  return"";

}
function validarAceite(){
  if(!campoAceito.checked){
    return`para enviar esta reserva deve aceitar os termos.`;

  } return"";

}

function erroDoCampo(campo){
  switch (campo){
    case "nome":
    return validarNome (campo.value);

    case"telefone":
    return validarTelefonr(campo.value);

     case "data":
      return validarData(campo.value);

      case" hora":
      return validarHora(campo.value);

      case "pessoas":
        return numeroDePessoasValido(campo.value);

        case "email":
          return validarEmail (campo.value);
          
          case "observacoes":
            return observacoesValidas(campo.value);

            case "aceito":
              return validarAceite(campo.value);
              default:

              return ""
              
  }
}
function validarCampo(campo) {
  const erro= erroDoCampo(campo);
  const paragrafoErro = document.querySelector(`#erro-${campo.id}`);

  paragrafoErro.textContent = erro;

  if (erro === "") {
    campo.removeAttribute("aria-invalid");
    return true;
  }

  campo.setAttribute("aria-invalid", "true");
  return false;
}

const camposValidos = [
  campoNome,
  campoTelefone,
  campoData,
  campoNumeroPessoas,
  campoEmail,
  campoObservacoes,
  campoAceito
];

function validarFormulario() {
  let primeiroErrado = null;

  for (const campo of camposValidos) {
    if (!validarCampo(campo)) {
      primeiroErrado = campo;
      break;
    }
  }

  if (primeiroErrado) {
    primeiroErrado.focus();
    return false;
  }

  return true;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (!validarFormulario()) {
    return;
  }
  guardarReserva();
  console.log()

  

  console.log("Formulario enviado com sucesso!");
});

function calcularSinal(numeroPessoas){
  if(numeroPessoas >=PESSOA_COM_SINAL){
    const sinal=numeroPessoas * SINAL_POR_PESSOA;
    return sinal;
} return 0;

}
function atualizarSinal(){
  if(validarCampo(campoNumeroPessoas)!==""){
    textoSinal.textContent="-";
    return;
  }


textoSinal.textContent=calcularSinal(campoNumeroPessoas.value);
return
}


campoNumeroPessoas.addEventListener("input",atualizarSinal);

function guardarReserva(){
  const numPessoas=Number(campoNumeroPessoas.value);

  const reserva ={
    nome:campoNome.value.trim(),
    telefone:campoTelefone.value.trim(),
    data:campoData.value,
    hora:campoHora.value,
    numeroPessas:numPessoas,
    email:campoEmail.value.trim(),
    observacoes: campoObservacoes.value.trim(),
    sinal:calcularSinal(numPessoas)
  }
  semReservas.push(reserva);
 limparFormulario();
 


}                                                                    

 function limparFormulario(){
  formulario.reset();
  atualizarSinal();


}

function formatarData(data){
  return`${data.slice(8, 9)}/${data.slice(5, 7)}/${data.slice(0, 4)}`

}

  console.log(formatarData("2026-12-09"));

function criarItemReserva(reserva){
  const item=document.createElement("li");
  //operador ternario:consicao?"valor se for verdade":valor se for falso 
  
  //exemplo:3<4? "verdade":"falso"

  const palavraPessoa=  reserva.numeroPessoas===1 ? "pessoas":"pessoas";
  const texto=document.createElement("span");
texto.className="reserva-texto";
texto.textContent=`${formatarData(reserva.Data)}-${reserva.hora}:
${reserva.nome}(${reserva.numeroPessoas} ${palavraPessoa})`;

if (semReservas.observacoes !==""){
  const notas= document.createElement("small");
  notas.textContent=reserva.observacoes;
  item.appendChild(notas);

}
item.append(texto);
return item;

}

function desenharReservas(){
  listaReservas.innerHTML="";

  for (const reserva of reservas){
    listaReservas.append(criarItemReserva(reserva));
  }
  semReservas.hidden=reservas.length>0;

  
}

