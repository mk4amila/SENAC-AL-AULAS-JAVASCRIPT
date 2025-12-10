// objetos são coleções de propriedades, onnde cada propriedade é uma associação entre uma chave (ou nome ) e valor.
  let pessoa = {
    nome: " letmaria kamila",
    idade: 17,
    profissao: "Desenvolvedora",
    empregado: false,
    saudacao: function(){
        console.log("olá, meu nome é " + this.nome)
    }
} 

pessoa.idade = 18 // Mudando o valor da propriedae 'idade'
pessoa.profissao = "psicologa "

console.log(pessoa) 

pessoa.cidade = "Arapiraca" 

console.log(pessoa)

