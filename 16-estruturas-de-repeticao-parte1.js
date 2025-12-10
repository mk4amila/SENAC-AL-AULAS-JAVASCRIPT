/**
 * Estrutura de Repetição - parte 1
 * for
 */
//Inicializaçâo; condição de parada; incremento/decremento
for (let i = 0; i < 5; i++){
    console.log("Executando o for")
}

const listaDeEmail = [
    "mk@gmail.com",
    "ferreira@gmail.com",
    "senac@gmail.com",
]


//console.log(listaDeEmail.length) //.length mostra o tamanho do array
for (let i = 0; i < listaDeEmail.length; i++){
    console.log(`Enviando email para ${listaDeEmail[i]}`)
}