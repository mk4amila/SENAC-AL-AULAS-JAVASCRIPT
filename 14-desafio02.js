//desafio 01
let semana ="0"

switch (semana) {
    case "0":
        console.log(" hoje é domingo")
        break;
    case "1":
        console.log(" hoje é segunda-feira")
        break;
    case "2":
        console.log("hoje é terça-feira") 
        break;
    case "3":
        console.log("hoje é quarta-feira") 
        break;
    case "4":
        console.log("hoje é quinta-feira")
        break;
    case "5":
        console.log("hoje é sexta-feira") 
        break;
    case "6":
        console.log("hoje é sabado") 
        break;
    default: 
        console,log("Dia inválido")
}

//desafio 02

let numero = 5

if (numero >=10 && numero <=20){
    console.log("o número está entre 10 e 20")
} else if (numero =5){
    console.log("O número é igual a 5.")
}else{
    console.log("o número não esta entre 10 e 20 e não é igual a 5.")
}

//desafio 03

let num = " 5===5"
let num2= "5==='5'"

if (num === num){
    console.log("correto, 5===5")
} else if (num === num2)
    console.log("5 não é estritamente igual a '5'")

