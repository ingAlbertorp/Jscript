//Calculadora
const prompt = require("prompt-sync")({sigint: true})

function sumar(a,b){
    suma = a + b
    console.log(`el resultado es: ${suma}`)
}

function restar(a,b){
    resta = a - b;
    console.log(`el resultado es: ${resta}`)
}

function mult(a,b){
    multiplicar = a * b;

    console.log(`el resultado es: ${multiplicar}`)
}

function div(a,b){
    dividir = a / b;

    console.log(`el resultado es: ${dividir}`)
}

do{

    console.log(`Bienvenido a calculadora \n`)

    let num1 = Number(prompt(`ingrese el primer numero: `))
    let num2 = Number(prompt(`ingrese el segundo numero: `))

    console.log(`eliga operacion:`)
    console.log(` 1. + \n 2. - \n 3. * \n 4. /`)
    let op = Number(prompt(`\ningrese el numero de la opcion: `))

    switch(op){

    case 1: 
        sumar(num1,num2)
    break
    case 2: 
        restar(num1,num2)
    break 
    case 3: 
        mult(num1,num2)
    break
    case 4:
        div(num1,num2)
    break 
    default:
        console.log(`error eliga una opcion correcta`)
    }
    let rep = Number(prompt(`desea realizar otra operacion? 1. SI 2. NO: `))
}while(rep = 1)