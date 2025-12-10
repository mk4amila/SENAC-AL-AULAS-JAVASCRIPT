/**
 * map() - percorre um array e aplica uma função a cada um dos seus elementos.
 */
const pessoas = [
    {nome:"maria " , idade: 14},
    {nome:"kamila" , idade: 17},
    {nome:"rosilda" , idade:52},
    {nome:"Adilson" , idade:55},
]

const nomes = pessoas.map((pessoa) =>{
    return{
        nome:pessoa.nome
    }
})

console.log(nomes)