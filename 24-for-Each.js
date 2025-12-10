/**
 * for Each
 */

const pessoas = [
    {nome:"maria " , idade: 14},
    {nome:"kamila" , idade: 17},
    {nome:"rosilda" , idade:52},
    {nome:"Adilson" , idade:55},
]

pessoas.forEach((pessoa, indice) => {
    console.log(pessoa, indice)
} )