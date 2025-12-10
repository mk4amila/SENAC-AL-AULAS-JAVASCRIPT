/**
 * Estruturas condicionais - parte 02
 * 
 * switch de acordo com o valor da variavrel.
 * break para parar assim q encontrar o switch correto.
 * default caso não encontre nenhum.
 */
 let fruta ="jaca"

switch (fruta) {
    case "maçã":
        console.log("O valor da maçã é R$ 2,00")
        break;
    case "banana":
        console.log("O valor da banana é R$ 1,50") 
        break;
    case "jaca":
    case "melancia":
        console.log("O valor da jaca e da melancia é R$ 3,00")
        break;
     default:
        console.log("Desculpa, não temos a fruta" )

}