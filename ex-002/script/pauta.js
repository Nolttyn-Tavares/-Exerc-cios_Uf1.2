// ==========================================================================
// A Pauta da Turma
// ==========================================================================

let nome = prompt("qual é o seu nome?");
let nota = Number(prompt("qual a sua nota final (0-20)"));
let classificacao;
if (nota <= 9.5) {
  ("reprovado");
}
if (nota == 10) {
  classificacao = " aprovado";
} else if (nota >= 14) {
  classificacao = "suficiente";
} else if (nota > 14 <= 16) {
  classificacao = "bom";
} else if (nota < 17) {
  classificacao = "muito bom";
} else {
  classificacao = "excelente";
}

let aprovado = nota > 10;
let falta = 20 - nota;
let par = nota % 2 == 0;

console.log("nome:" + nome);
console.log("nota" + nota);
console.log("classificacao" + classificacao);

console.log("aprovado" + aprovado);
console.log("faltam" + falta + "valores para 20");
console.log("A nota par:" + par);
