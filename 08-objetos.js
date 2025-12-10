// objetos são coleções de propriedades, onnde cada propriedade é uma associação entre uma chave (ou nome ) e valor.
let pessoa = {
    nome: " maria kamila",
    idade: 17,
    profissao: "Desenvolvedora",
    empregado: false,
    saudacao: function(){
        console.log("olá, meu nome é " + this.nome)
    }
} 

console.log(pessoa.nome) //Acessando a propriedade 'nome'
console.log(pessoa.idade) //Acessando a propriedade 'idade'
console.log(pessoa.profissao)//Acessando a propriedade 'profissao'
console.log(pessoa.empregado) //Acessando a propriedade 'empregado'
console.log(pessoa) //exibindo o objeto completo

pessoa.saudacao() //Chamndo o método 'saudacao'