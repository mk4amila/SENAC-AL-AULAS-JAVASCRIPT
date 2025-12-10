/**
 * Filter()
 */
const pessoas = [
    {nome:"maria " , idade: 14},
    {nome:"kamila" , idade: 17},
    {nome:"rosilda" , idade:52},
    {nome:"Adilson" , idade:55},
]

const pessoaComMaisDe18Anos = pessoas.filter
((pessoa) =>pessoa.idade >=18 )

console.log(pessoaComMaisDe18Anos)