// Função 1: Pedir número 
function pedirnumeroDe1a10() {
  let numero = 0;

  do {
    // Pergunta qual tabuada
    numero = Number(prompt("Que tabuada querem ver? (1 a 10)"));

    // Validação: Se cancelar (vazio) ou não for inteiro entre 1 e 10
    if (numero === 0 || isNaN(numero) || numero < 1 || numero > 10) {
      // Se for cancelado (0), mantém o loop para tentar novamente

    } else {
      
    }
  } while (
    numero === 0 ||
    !Number.isInteger(numero) ||
    numero < 1 ||
    numero > 10
  );

  return numero;
}

// Função 2: Mostrar tabuada (for loop)
function mostrarTabuada(numero) {
  console.log(`Tabuada de ${numero}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero}x${i}=${numero * i}`);
  }
}

// Função 3: Somar tabuada (return da soma)
function somarTabuada(numero) {
  let soma = 0;
  for (let i = 1; i <= 10; i++) {
    soma += numero * i;
  }
  return soma;
}

// Função 4: Mostrar resultados pares ( usando continue)
function mostraResultadosPares(numeros) {
  console.log(`Resultados pares da tabuada de ${numeros}:`);
  for (let i = 1; i <= 10; i++) {
    let resultado = numeros * i;
    // Se o resultado for ímpar, saltamos para o próximo
    if (resultado % 2 !== 0) {
      continue;
    }
    // Se for par, mostra na console
    console.log(`${numeros}x${i}=${resultado}`);
  }
}

// 1. Perguntar ao utilizador
const n = pedirnumeroDe1a10();

// 2. Verificar se não foi cancelado (0) e executar as outras funções
if (n !== 0) {
  mostrarTabuada(n);

  const soma = somarTabuada(n);
  console.log(`A soma da tabuada do ${n} é ${soma}.`);

  mostraResultadosPares(n);
} else {
  console.log("O utilizador cancelou a operação.");
}
