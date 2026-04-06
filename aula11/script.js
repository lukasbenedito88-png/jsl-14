// 1. Definição das variáveis (entradas)
let precoOriginal = 100.00; // Exemplo de preço
let corEtiqueta = "Azul";   // Exemplo de cor

let precoFinal;
let desconto;

// 2. Estrutura de decisão para calcular o desconto
switch (corEtiqueta.toLowerCase()) {
    case "amarelo":
        desconto = 0.20; // 20%
        break;
    case "azul":
        desconto = 0.30; // 30%
        break;
    case "vermelho":
        desconto = 0.40; // 40%
        break;
    case "verde":
        desconto = 0.10; // 10%
        break;
    default:
        desconto = 0; // Sem desconto para outras cores
        console.log("Cor inválida");
}

// 3. Cálculo do preço final
precoFinal = precoOriginal - (precoOriginal * desconto);

// 4. Saída de dados
console.log(Preço original: R$ ${precoOriginal});
console.log(Cor da etiqueta: ${corEtiqueta});
console.log(Preço com desconto: R$ ${precoFinal.toFixed(2)});