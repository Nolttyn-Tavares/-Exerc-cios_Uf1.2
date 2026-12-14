
const Desconto_Cartao = 5;

//async...await
async function carregarDados(){
  //fazer pedido e esperar por uma resposta e so enatao utilizar os dados

  const dados= await fetch("dados/menu.json").then(async(resposta)=>{
    if(resposta.ok&& resposta.status===200){
      return await resposta.json();
    }
else { console.log ("ocorreu um erro ao tentar carregar o menu")
  return;
}
  });
return dados;

}

const resultado=carregarDados();
let menu=[];
resultado.then((res)=>{
  console.log({res});
  menu=res.menu;
  desenharMenu();
});




// devolve o produto do menu 
function procurarProduto(menu, codigo) {
  return menu.find((item) => item.codigo === Number (codigo));
}

function textoMenu() {
  const opcoes = menu.map(
    (item) => `${item.codigo} - ${item.nome} (${item.preco} ECV)`,
  );
  return `Escolha um produto digitando o código (ou 0 para sair):\n${opcoes.join("\n")}`;
}

function pedirQuantidade(produto) {
  let quantidade = 0;

  do {
    const resposta = prompt(`Insira a quantidade de ${produto.nome}:`);

    if (resposta === "0" || resposta === null) {
      return 0;
    }
    quantidade = Number(resposta);
  } while (isNaN(quantidade) || quantidade < 1);

  return quantidade;
}

function acrescentarAoPedido(pedido, produto, quantidade) {
  const itemPedido = pedido.find((item) => item.codigo === produto.codigo);

  if (!itemPedido) {
    pedido.push({
      codigo: produto.codigo,
      nome: produto.nome,
      preco: produto.preco,
      quantidade: quantidade,
    });
  } else {
    itemPedido.quantidade += quantidade;
    pedido.splice(pedido.indexOf(itemPedido), 1, itemPedido);
  }
}

function calcularTotal(pedido) {
  let total = 0;

  for (let i = 0; i < pedido.length; i++) {
    total += pedido[i].preco * pedido[i].quantidade;
  }
  return total;
}


/////==== mostra talao=====///

function mostrarTalao(pedido, desconto) {
  console.log("==== Café Morabeza ===");

  for (const itemPedido of pedido) {
    console.log(
      `${itemPedido.nome}\n \t ${itemPedido.quantidade} x ${itemPedido.preco}\t\t ${itemPedido.preco * itemPedido.quantidade} ECV`,
    );
  }
  const subtotal = calcularTotal(pedido);
  console.log(`Subtotal: ${subtotal} ECV`);
  if (desconto > 0) {
    const totalAPagar = subtotal - subtotal * (desconto / 100);
    console.log(`Desconto: ${desconto}%`);
    console.log(`Total a pagar: ${totalAPagar} ECV`);
  }
}

const listaTalao = document.querySelector("#lista-talao");
const textoTotal = document.querySelector("#total");
const semPedido = document.querySelector ("#sem-pedido");
const aviso = document.querySelector("#aviso");
const botaoLimpar = document.querySelector("#limpar");
const pesquisa = document.querySelector("#pesquisa") 

const CAMPOS_DE_ESCREVER=["INPUT", "TEXTAREA", "SELECT" ];
pesquisa.addEventListener("input", desenharMenu);

const pedido = [];
let codigo = prompt(textoMenu());

while (codigo !== "0" && codigo !== null) {
  const produto = procurarProduto(menu, Number(codigo));

  if (!produto) {
    console.log(
      `O produto com o código ${codigo} não existe! Insira um código válido.`,
    );
  } else {
    const quantidade = pedirQuantidade(produto);
    if (quantidade > 0) {
      acrescentarAoPedido(pedido, produto, quantidade);
    }
  }
  codigo = prompt(textoMenu());
}
if (pedido.length === 0) {
  console.log("nenhum pedido registrado! Nada a pagar.");
} else {
  let cartao = Number(
    prompt(
      `deseja aplicar desconto do cartao?\n 1 -sim\n 2 -Nao \n Insira o codigo`,
    ),
  );

  if (!isNaN(cartao) && cartao === 1) {
    mostrarTalao(pedido, Desconto_Cartao);
  } else {mostrarTalao(pedido,0);

  }
}


 //=======/====== CRIAR ITEM MENU =======/=========//

function criarItemMenu(produto){
   const ajuda = document.querySelector("#ajuda")
        const itemMenu = document.createElement("li");

        const TEXTO_AJUDA = ajuda.textContent.trim();

        itemMenu.className = "produto";

        const name = document.createElement ("span");
        name.textContent = `${produto.codigo} ${produto.nome}`;

        const preco = document.createElement ("span");
        preco.className = "preco";
        preco.textContent = `${produto.preco} ECV`;
        itemMenu.append(name, preco);
        if(!produto.disponivel){
            itemMenu.classList.add ("esgotado")

            const etiqueta = document.createElement("Span");
            etiqueta.className = "etiqueta";
            etiqueta.textContent = "esgotado";
            itemMenu.append(etiqueta);
        }
        const botaoPedir = document.createElement("button");
        botaoPedir.type = "button";
        botaoPedir.textContent = "Pedir";
        botaoPedir.className = "botao";
        botaoPedir.disabled = !produto.disponivel;
        botaoPedir.addEventListener("click", () =>{
          pedir(produto.codigo, 1);
        });

        itemMenu.addEventListener("mouseenter", () => {
          itemMenu.classList.add("destaque");
          if (produto.disponivel) {
            ajuda.textContent = `Pressiona a tecla ${produto.codigo}
             para pedir o produto ${produto.nome}`;
          } else {
            ajuda.textContent = ` O produto ${produto.nome} esta 
            esgotado`;
          }
        });

        itemMenu.addEventListener("mouseleave", () => {
          itemMenu.classList.remove("destaque");
          ajuda.textContent = TEXTO_AJUDA;
        })

        itemMenu.append(botaoPedir);
        
        return itemMenu;
 }

 //==========//====DESENHAR MENU=======//==========//

function desenharMenu(){
    const listaMenu = document.querySelector("#lista-menu");
   
    listaMenu.innerHTML = "";

    const textopesquisa = pesquisa.value.trim().toLowerCase();
    const menuFiltrado = menu.filter((item) =>
      item.nome.toLowerCase().includes(textopesquisa),
    );
    if (menuFiltrado.length === 0) {
      mostrarAviso("Nenhum produto corresponde ao texto pesquisado");
      return;
    }
    
    for (const item of menuFiltrado){
        listaMenu.appendChild(criarItemMenu(item));
    }

}

desenharMenu();
 


botaoLimpar.addEventListener("click", limparTalao);
function mostrarAviso(mensagem){
    aviso.textContent = mensagem;
    aviso.hidden = mensagem ==="";
}
///========== desenhar talao  =====================///


function desenharTalao(){
    listaTalao.innerHTML="";
    semPedido.hidden= pedido.length> 0;
    botaoLimpar.disabled = pedido.length === 0;

for (const itemPedido of pedido){
    const itemTalao = document.createElement("li");
    itemTalao.textContent = `${itemPedido.quantidade} X ${itemPedido.nome}:
    ${itemPedido.quantidade*itemPedido.preco}ECV`

    const menos = criarBotaoTalao(
      "-",
      "menos",
      itemPedido.codigo,
      "Diminuir quantidade do produto no pedido")

       const mais = criarBotaoTalao(
      "+",
      "mais",
      itemPedido.codigo,
      "Aumentar quantidade do produto no pedido"
    );
    itemTalao.append(menos, mais);
     listaTalao.append(itemTalao);
}
textoTotal.textContent = calcularTotal(pedido);

}

listaTalao.addEventListener(
  "click",
  (event) => {
    const acao = event.target.dataset.acao;
    const codigo = event.target.dataset.codigo;

    if(acao === "mais"){
      pedir(Number(codigo), 1);
    } else if (acao === "menos") {
      tirarUm(Number(codigo));
    }
  });
function pedir(codigo, quantidade){
    const produto = procurarProduto(menu, codigo);

    if(!produto){
        mostrarAviso(`O produto com o codigo ${codigo} nao existe!`)
        return;
    }

    if (!produto.disponivel) { 
        mostrarAviso (`O produto com o codigo ${codigo} nao esta disponivel!`)
        return;
    }

    mostrarAviso("");

    const linhaPedido = pedido.find((item) => item.codigo === codigo);
    if (!linhaPedido){
        pedido.push({
            codigo:produto.codigo,
            nome:produto.nome,
            preco: produto.preco,
            quantidade: quantidade,
        });
    }else {
        linhaPedido.quantidade += quantidade;
        pedido.splice(pedido.indexOf(linhaPedido), 1, linhaPedido);
    }
  desenharTalao();
} 

function limparTalao(){
  pedido.splice(0,pedido.length);
  mostrarAviso("");
  desenharTalao();
}

document.addEventListener("click", (event) => {
  console.log(
  event.targe,
  event.type,
  event.clientX,
  event.clientY,
  )
});

document.addEventListener("keydown", (event) => {
  if (CAMPOS_DE_ESCREVER.includes(event.target.tagName)) {
    return;
  }

    switch (event.key){
    case "1" || 1:
      pedir(1, 1);
      break;
    case "2" || 2:
      pedir(2, 1);
      break;
    case "3" || 3:
      pedir(3, 1);
      break;
    case "4" || 4:
      pedir(4, 1);
      break;
    default:
      mostrarAviso("Utilize os teclas 1 a 4 para fazer pedidos!");
      break;
  }

});
function criarBotaoTalao(simbolo, acao, codigo, descricao){
  const botao = document.createElement("button");
        botao.type = "button";
        botao.textContent = simbolo;
        botao.className = "botao botao-pequeno";
        botao.setAttribute("aria-label", descricao);
        botao.dataset.acao = acao;
        botao.dataset.codigo =codigo;
    
 return botao;
}


// ============///===============///==========//
 
function tirarUm(codigo) {
  const itemPedido = pedido.find(
    (pedido) => pedido.codigo === codigo
  );
  if (!itemPedido) {
    return;
  }

 itemPedido.quantidade -= 1;
 mostrarAviso("");
 desenharTalao();

}




pedir(2,2);
pedir (3,2);
pedir (4,6);


