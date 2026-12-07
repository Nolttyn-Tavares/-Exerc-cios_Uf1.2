/*
  variaveis:
    - let
    - const
*/

let nome = "Erik"; // string
let idade = 22; // number
let estaPresente = true; // boolean (true ou false)
let altura = 1.73; // number (float)

let nota; // undefined
let media = null; // valor intencional de vazio

const morada = "Assomada"; // string

nome = "Maria";
idade = 28;
// morada = "street"; // não é possível alterar uma const

console.log("O meu nome é: " + nome, "a minha idade é: " + idade);
console.log("A minha morada é: " + morada);

console.log(typeof nome); // tipo de dados da variável nome

let nomeCafe = "Cappuccino";
let preco = 250;
let quantidade = 2; // faltava dar um valor

let total = preco * quantidade;

console.log(nome + " pediu " + quantidade + " " + nomeCafe);
console.log("O total a pagar é de " + total + " escudos.");


//================================================================
//Aula 2 - Operadores e setruturas de controlo
//A caixa do café Morabeza
//================================================================

const aluno ="Erik";

console.log(`o nome do aluno e:${aluno}`);// o nome do aluno e: Erik
const precoCafe = 40.5;
const precoCapuccino ="50";

console.log(`A soma dos dois: ${precoCafe + precoCapuccino}`); // A soma dos dois: 90.5
console.log(`Subtraindo:${precoCapuccino -  precoCafe}`); //Subtraindo: 9.5
console.log(`O preco de tres cafes e : ${precoCafe * 3}`); //On preco dos tres cafes e:121.5
console.log(`black Friday preco de cofe metade:${precoCafe / 2}`); //Black Friday preco de cafe pela matade: 20.25

console.log(`Resto de divisao: ${precoCafe % 2}`);
console.log(`Exponencial: ${precoCafe ** 2}`);


let caixa =0;
let poteGorgeta =0;

//vendi um cafe
caixa +=precoCafe; //caixa = caixa + precoCafe
poteGorgeta += precoCafe * 0.1; //poteGorgeta = poteGorgeta + precoCafe * 0.1

//vendi um capuccino
caixa += precoCapuccino; //caixa = caixa + precuapuccino
poteGorgeta += precoCapuccino * 0.1; //poteGorgeta = potegorgeta + precoCapuccino * 0.1

// vendi um cafe com desconto de 10%
caixa += precoCafe; // caixa = caixa + precoCafe
caixa -= precoCafe *0.1; //caiuxa = caixa -precoCafe * 0.1

poteGorgeta /= 2;
 
console.log(`o valor atual da caixa e: ${caixa}`);

 let numClientes= 0;

 //++ incremento (adiciona) mais 1 sobre o valor atual
 //-- decrementa (subtrai)mais 1 do valor atual

 // entrou um cliente novop 
 numClientes++; //adiciona mais um sobre o num ero atual // era  0 e ficou 1
 // entrou mais um client
 numClientes++;//adiciona mais um sobre o num ero atual//era 1 e ficou 2

 //saiu um cliente
 numClientes--; // subtrai1 do numero de clientes //eram 2 e ficou 1

 console.log(`o numero de clientes e: ${numClientes}`)

 //verificar se o preco de cafe e maior do que o preco de capuccino
 console.log(precoCafe > precoCapuccino); //false
 console.log(precoCapuccino > precoCafe); //true

 //verifica se o valor do caixa e maior do que 100, se for dou um bonos de 10$ de gorgeta
 
 console.log(caixa > 100); //true

 //calculo do troco na venda do cafe
 let valorPago =200;
 console.log(valorPago > precoCafe); //true

 console.log(`o troco e de:${valorPago-precoCafe}`);

 //calculo de troco na venda de um capuccino
 let valorPago2 = 50;
 console.log(valorPago2 === precoCapuccino) // true

 console.log(`o troco e de: ${valorPago2 - precoCapuccino}`);


 // --------------------------------------------------------------------------
// 4. Operadores lógicos
// --------------------------------------------------------------------------


const temCartao = true;
const cafesPedidos = 6;

console.log(temCartao &&  cafesPedidos >= 5); // true: as duas são verdade
console.log(temCartao || cafesPedidos >= 10); // true: basta uma
console.log(!temCartao); // false: o contrário


//aplicando o (não)   "!" nesse caso oque é ""false" vira  passa a se parecer como verdade e oque é "true" passa a se passar por "false"
1+1 !==3//true
!(1+1==3)//true


//operadores lógicos visão geral
console.log(10>5)//true
console.log(10<5)//false

console.log(10>5 && 10 > 14) // false pq mo && os dois valores tem de ser verdadeiros

//ex:

const age=18
const genero="m."

console.log(age>=18 && genero ==="m") //true && => true

// vamos ver o operador "ou" "||"
const temCartaoFidelidade=true
const temCuponDesconto=false

console.log(temCartaoFidelidade || temCuponDesconto); //true pq pelomenos um dá verdadeiro

console.log(!temCartaoFidelidade); //!true =>false pq o "!" tem a funçao de verificar se o valor é falso, se for falso ele confirma como "true", se for verdadeiro confirma como "false" pois está a ptocura do false e não achou então ele apenas confirma que false não está lá.


//decisores

/* if->
else -> senao
else if-> senao se
switch -> Escolha ou casos



se(condicao for verdadeira) entao{// faça isso}

senao entao {//faca aquilo}

senao se (outra condicao for verdadeira) entao{//faça isto}

se idade for maior do que 18 entao
  //pode entrar no cfhurrasco

  senao se estiver acompanhado de um responsavel entao // pode entrar no churrasco

  senao // nao pode entrar no churrasco

*/

if ( age >=18) {  console.log("e maior de idade");
} else{
  console.log("nao e maior de idade");
}
if (age >= 18 && genero === "m") {
  console.log("el eh grande e mastxo");
} else if (age >= 18 && genero === "f")
{console.log("el e grande e femia");
 } else {
  console.log("");
 }

const nacionalidade = "cv";

switch (nacionalidade) {
  case "cv":
    console.log("kualeh nha mano");
    break;
  case "pt":
    console.log("como estas!");
    break;
  case "gui":
    console.log("eh cuman de corpo");
    break;
  case "sen":
    console.log("na nga def");
    break;
  default:
    console.log("agh kz mo stau");
}
console.log(10 + 3 * 2);    // 16 -> a multiplicação é feita antes da soma
console.log((10 + 3) * 2);   // 26 -> os parênteses são resolvidos primeiro
console.log(17 % 3);   // 2 -> resto da divisão de 17 por 3
console.log(20 % 2);    // 0 -> resto da divisão de 20 por 2 (número par)
console.log(2 ** 4);   // 16 -> 2 elevado a 4
console.log("7" + 3);   // "73" -> com string, o + concatena (junta texto)
console.log("7" * 3);   // 21 -> o * converte a string "7" para número
console.log("7" * 3);   // 21 -> o * converte a string "7" para número
console.log(5 > 3 && 2 > 4);   // false -> && exige que as duas sejam verdadeiras (true && false)
console.log(5 > 3 || 2 > 4);   // true -> || basta uma ser verdadeira (true || false)
console.log(!5 > 3);    // false -> !5 vira false, depois false > 3 (0 > 3) é false
console.log("5" == 5);    // true -> == compara só o valor (converte o tipo)
console.log("5" === 5);   // false -> === compara valor e tipo (string vs número)
console.log(parseInt("12 anos"));     // 12 -> lê os números até encontrar texto
console.log(Number("12 anos"));    // NaN -> não consegue converter a string inteira em número


 // ciclos

 // for -> usamos quando sabemos exatamente quantas vezes queremos que o
 // ciclo rode
 for (let i = 1; i <= 5; i++) {
  console.log(`cliente numero ${i}`);
 }

 let precoTemp = 90; // preço de um café (valor de exemplo)
  for (let quantidade = 1; quantidade <= 5; quantidade++) {
  console.log(`${quantidade} cafes custam: ${precoTemp * quantidade}`);
 }

 // contador que conta de 10 a 0

 for (let i = 10; i >= 0; i--) {
  console.log(`Tempo restante: ${i}`)
  }


  //wile -> quando nao sabes exatamentequantos vezes queremos que o 
  //ciclo rode
  const precoMoinho = 5000;
  const poupancaDiario = 100;
  let totalPoupado = 0;
  let dia = 1;

  while (totalPoupado <= precoMoinho) {
    totalPoupado += poupancaDiario;
    dia++;

    if (dia >= 40) {
      break;
    }
  }

  //================== FUNCOES============================

function saudar() {
  console.log("olá, bem-vindo ao café Morabeza");
}

saudar(); // chamar a função e executar o código

let nomeCliente = "Andrade";

function receberNomeDoCliente(nome) {
  nomeCliente = nome;
}

function saudarNovoCliente() {
  console.log(`olá ${nomeCliente}, bem-vindo ao café Morabeza`);
}

receberNomeDoCliente("Montrond");
saudarNovoCliente();

function calcularDesconto(quantidade, temCartao) {
  let desconto = 0;

  if (quantidade >= 15) {
    desconto = 15;
  } else if (quantidade >= 10) {
    desconto = 10;
  }

  if (temCartao) {
    desconto += 5;
  }

  return desconto;
}

const valorDesconto = calcularDesconto(15, false); // recebe o valor de retorno da função (ex: 15)
console.log(`Desconto calculado: ${valorDesconto}`);

function aplicarDesconto(subtotal, desconto) {
  let valorFinal;
  valorFinal = subtotal - (subtotal * desconto) / 100;

  return valorFinal;
}

let totalApagar = aplicarDesconto(150, valorDesconto);
console.log(`o valor final a pagar é de: ${totalApagar} ECV`);

function nomeDaFuncao(parametro) {
  // corpo da função
  // retorno da função
}

const nomeDaFuncaoArrow = (parametro) => {
  // corpo da função
  // retorno da função
};

nomeDaFuncao("parametro");

// Arrays
const produtos = ["Cafe", "Capuccino", "Mocha", "Ice Tea", "Sopa"];
console.log(produtos);
console.log(produtos[2]);

produtos[4] = "sanduiche"; // substitui o item na posição 4 pelo novo valor
produtos.push("Bolo"); // adiciona um item no final do array
produtos.pop(); // remove o último elemento do array

console.log(produtos);

const alunos = [
  {
    nome: "Leandro",
    morada: "vila calmo",
  },
  {
    nome: "Daniela",
    morada: "Vila Nova",
  },
  {
    nome: "Tizza",
    morada: "barral de stret",
  },
  {
    nome: "Vanessa",
    morada: "Safende",
  },
];

alunos.push({
  nome: "Janine",
  morada: "Bairo Craveiro Lopes",
});

alunos[3].morada= "txadinha street";

for (let i = 0; i < alunos. length; i++){
  console.log(alunos[i]);
}


console.log(alunos);

//objetivos

const estudante ={
  nome: "Leandro",
  morada:"Vila Nova",
  id: 1313,
  turno: "Manha"
};


 const estado = document.querySelector("#estado");
const selo = document.querySelector("#selo");

const hora = new Date().getHours();
const aberto = hora >= 7 && hora < 20; // o café abre das 7h às 20h

if (aberto) {
  estado.textContent = `Estamos abertos: são ${hora}h e fechamos às 20 horas`;
  estado.classList.add("aberto");
  selo.src = "imagens/aberto.svg";
  selo.alt = "Selo de aberto";
} else {
  estado.textContent = `Estamos fechados: são ${hora}h e abrimos às 7 horas`;
  estado.classList.add("fechado");
  selo.src = "imagens/fechado.svg";
  selo.alt = "Selo de fechado";
}
selo.hidden = false;

const menu = document.querySelector("#lista-menu");

const itemMenu = document. createElement("li");
itemMenu.textContent = "Cafe Expresso";

menu.appendChild(itemMenu);

const itemMenu2 = document.createElement("li");
itemMenu2.textContent="capuccino";

menu.appendChild(itemMenu2);

const itemMenu3 = document.createElement("li");
itemMenu3.textContent="Mocha";

menu.appendChild(itemMenu3);


