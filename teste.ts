import { ArraySimples } from "./ArraySimples";
import * as readlineSync from "readline-sync";

// Solicita os dados ao usuário
const entrada = readlineSync.question("Digite os elementos separados por virgula: ");

// Trata os dados
const elementos = entrada.split(",").map((item) => {
  const valor = item.trim();
  const numero = Number(valor);
  return isNaN(numero) ? valor : numero;
});

// Cria a instância da classe
const array = new ArraySimples<typeof elementos[0]>(elementos);

// Exibe o resultado
console.log("Array sem duplicatas:", array.removeDuplicados());
