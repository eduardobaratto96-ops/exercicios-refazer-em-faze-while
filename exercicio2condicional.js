let peso = "90"
let altura = 1.79; 

let imc = peso / (altura * altura);

console.log("Seu peso  IMC é: " + imc);

if (imc < 18.5) {
    console.log("Abaixo do peso");
} else if (imc >25) {
    console.log("Peso normal");
} else if (imc < 30) {
    console.log("Sobrepeso");
} else {
    console.log("Obesidade");
}