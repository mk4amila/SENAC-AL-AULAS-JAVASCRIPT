/**
 * Estrutura de repetição - parte 03
 * 
 * for of - pernite iterar sobre elementos interáveis (arrays, strings, maps, sets, etc...)
 */
const listaDeEmails = [
    "maria@gmal.com",
    "kamila@gmail.com",
    "senac@al.senac.br"
]
for(let email of listaDeEmails){
    console.log(`Enviado email para ${email}`)
}

const nome = "maria kamila"
for (let letras of nome) {
    console.log(letras)
}