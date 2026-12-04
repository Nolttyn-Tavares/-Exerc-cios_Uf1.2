// ==========================================================================
// A Hiace para o Interior
// ==========================================================================
//pedindo o destino e dando opçao de escolha para as pessoas
let destino = prompt(
  "Qual é o seu destino?:" +
    "1 Assomada\n" +
    "2 Tarrafal\n" +
    " 3 Pedra badejo\n" +
    "4 Cidade Velha",
);
let preco


switch (destino) {
  case "1":
    console.log( preco="o preço é 250");
    break;

  case "2":
    console.log(preco="o preço é 500");
    break;
  case "3":
    console.log(preco="o preço é 200");
    break;
  case "4":
    console.log(preco="o preço é 100");
    break;

  default:
    alert("esse destino não existe");
}

//pedindo a idade do passageiro e hora da viagem e se levam bagagem

const idade= Number (prompt
("qual a sua idade?"))
const horaDaViagem= Number(prompt ("em que horario pretende viajar?"))
const bagagem=prompt("leva bagagem grande(s/n)").toLowerCase

//vamos validar a idade dos passageiros
let valor=preco


if(idade>12|| idade>65){ valor=preco/2;
  "metade do preço"
}

