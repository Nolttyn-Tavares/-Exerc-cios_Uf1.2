import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { LogoIcon } from "./assets/icons/logo";

 function App() {
  const [count, setCount] = useState(0);

  const menu =[
    {
      id:1,
      nome:"cappucino",
      description: "café cremoso com leite",
      price: 10.99
    },

    {
      id: 2,
      nome: "café expresso",
      description: "café forte e aromático",
      price: 5.99,
   
    },

    {
      id: 3,
      nome:"bolo de cenoura",
      description: "bolo fofinho com cobertura de chocolate",
      price: 8.99,
    }
  ];


  return (
    <>
      <header className="w-full bg-amber-950 flex items-center p-5 gap-5">
        <LogoIcon className="text-white w-16 h-16"/>
        <img src="" alt="" />
        <div className="flex flex-col gap-1 items-start text-white">
          <span className="font-bold text-xl">Cafe Morabezza</span>
          <span className="italic text-sm">
            Porque tudo combina com um cafezinho!
          </span>
        </div>
      </header>
      <main>
        <div>
         <ul>
          {menu.map((item)=>{
            return<li className="bg-amber-100 text-amber-950">{`${item.id}:${item.nome}-${item.price}`}</li>;
          })
    
          }
         </ul>
            
          

        </div>


      </main>
    </>
  );
}

export default App;
