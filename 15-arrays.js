//Arrays são objetos que armagenam listas de valores em uma variável.

//ceclaração de um array
let frutas = ["maça", "banana","laranja"]

//acessando elementos do array pelo índice
console.log(frutas[0])//maça
console.log(frutas[1])//banana

//Adicionando um elemento ao final do array
frutas.push("uva","morango")
console.log(frutas)//["maça","banana", ..."morango"]

//removendo o último elemento do array
let ultimaFruta = frutas.pop()
console.log(ultimaFruta)
console.log(frutas)

//remover os seja em qualquer posição do array
//frutas.splice(qual quer remover)

//array sempre com []
//obeto sempre com  {}