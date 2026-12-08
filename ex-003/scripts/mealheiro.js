//  Mealheiro para o Carnaval

              // Pergunta até a resposta ser um número maior do que 0 (Cancelar devolve 0)
function pedirNumeroPositivo(pergunta) {
  let numero;

  do {
    const resposta = prompt(pergunta)

    if (resposta === null) {
      return 0;
    }

    numero = Number(resposta);
  } while (!Number.isFinite(numero) || numero <= 0);

  return numero;
}

              // Mostra o total de cada semana e devolve o número de dias
 function diasParaPoupar(objetivo, porDia) {  

  let total = 0;
   let dias = 0;

   while (total < objetivo) {
    
    dias++;
    total += porDia;

    if (dias % 7 === 0) {
        
      total += 500; 
      console.log(`Semana ${dias / 7}: ${total} escudos`);
    }
  }

  return dias;
}

                 // Transforma um número de dias em semanas e dias
function semanasEDias(dias) {

  const semanas = Math.floor(dias / 7);
  const resto = dias % 7;

  return `${semanas} semana(s) e ${resto} dia(s)`;
}

                  // Programa principal
const preco = pedirNumeroPositivo("Quanto custa a viagem? (escudos)");


if (preco !== 0) {

  const porDia = pedirNumeroPositivo("Quanto conseguem poupar por dia? (escudos)");

  if (porDia !== 0) {

    const dias = diasParaPoupar(preco, porDia);
    console.log(`Precisam de ${dias} dias: ${semanasEDias(dias)}.`);
  }
}


