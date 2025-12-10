 /**
  * Operadores lógicos de comparação 
  * 
  * Em JavaScript, os operadores de comparação são usados para comparar dois valores e retornam um valor booleano(treue ou false) com base no resultado da comparação.
  * 
  *  Aqui estão os principais operadores de comparação:
  * 
  * Igualdade (==): verificar se os dois valores são iguais, realizando coerção de tipo se necessário.
  * 
  * Estritamente igual (===): verificar se os dois valores são iguais em valor e tipo, sem coerção de tipo.
  * 
  * Desigualdade (!=): verificar se os dois valores não são iguais, realizando coerção de tipo se necessário.
  * 
  * Estritramente desigual (!==): verificar se os dois valores são desiguais semm coerção de tipo.
  * 
  * Mior que (>): verifica se o valor da esquerda é maior que o valor da direita.
  * 
  * menor que (<):verefica se o valor da esquerda é menor que o valor da direita.
  * 
  * Maior ou igual(>=): verefica se o valor da esquerda é maior ou igual ao valor da direita.
  * 
  * menor ou igual(<=):verifica se o valor da esquerda é meno r ou igual ao valor da direita.
  * */

 //igual (==)
    console.log("igual(==)")
    console.log(5 == "5")//true,pois realiza coerção de tipo
    console.log(5 == 5)//true 
    console.log(5 == 10)//false

 //estritamente igual (===)  
    console.log("igual(===)")
    console.log(5 === "5")//false, pois não realiza coerção de tipo
    console.log(5 === 5)//true 
    console.log(5 === 10)//false

    //Desigualdade (!=)
    console.log("Desigualdade (!=)")
     console.log(5 != "5")//false, pois realiza coerção de tipo
    console.log(5 != 10)//true 
    console.log(5 != 5)//false

    //Estritamente desigual (!==)
    console.log("Estritamente desigualdade (!==)")
    console.log(5 !== "5")//true, pois não  realiza coerção de tipo
    console.log(5 !== 10)//true 
    console.log(5 !== 5)//false

    //Maior que (>)
    console.log("maior que (>)")
    console.log(10 > 5)//true
    console.log(5 > 10)//false
    console.log(5 > 5)//false

    //Menor que (<)
    console.log("Menor que (<)")
    console.log(5 < 10)//true
    console.log(10 < 5)//false
    console.log(5 < 10)//false

    //Maior ou igual (>=)
    console.log("Maior ou igual (>=)")
    console.log(10 >= 5)//true
    console.log(5 >= 10)//false
    console.log(5 >= 5 )//true 

    //Menor ou igual(<=)
    console.log("Menor ou igual (<=)")
    console.log(5 <= 10)//true
    console.log(10 <= 5)//false
    console.log(5 <= 5)//true








