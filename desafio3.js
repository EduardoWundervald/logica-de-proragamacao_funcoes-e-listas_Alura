const prompt = require('prompt-sync')();

// Crie uma função que calcule o índice de massa corporal (IMC) de uma pessoa, a partir de sua altura, em metros, e peso, em quilogramas, que serão recebidos como parâmetro.
console.log('Crie uma função que calcule o índice de massa corporal (IMC) de uma pessoa, a partir de sua altura, em metros, e peso, em quilogramas, que serão recebidos como parâmetro.')
function calcImc (altura, peso){
    let imc = peso/(altura*altura);
    return imc*10000;
}
let peso = prompt('Informe seu peso: ');
let altura = prompt('Informe sua altura: ');
let imc = calcImc(altura, peso);
console.log(`IMC ${imc}`);
console.log('-------------------------');

// Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.
console.log('Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.')
function calcFatorial(num){
    let result;
    for(let i = num-1; i > 0; i--){
        num = num*(i);
        result = num;
        // num--;
    } 
    return result;
}
let num = prompt('Informe um número para saber seu fatorial: ');
let result = calcFatorial(num);
console.log(`O fatorial de ${num} é ${result}`);
console.log('-------------------------');
console.log('');

// Crie uma função que converte um valor em dólar, passado como parâmetro, e retorna o valor equivalente em reais. Para isso, considere a cotação do dólar igual a R$4,80.
console.log('Crie uma função que converte um valor em dólar, passado como parâmetro, e retorna o valor equivalente em reais. Para isso, considere a cotação do dólar igual a R$4,80.')
function cotacao(real){
    let valor = real*4.8;
    return valor;
}
let valor = cotacao(prompt('Informe um valor em reais para convertermos em dólar: '));
console.log(`O valor convertido em dólar é U$${valor}`);
console.log('-------------------------');
console.log('');

// Crie uma função que mostre na tela a área e o perímetro de uma sala retangular, utilizando altura e largura que serão dadas como parâmetro.
console.log('Crie uma função que mostre na tela a área e o perímetro de uma sala retangular, utilizando altura e largura que serão dadas como parâmetro.')
function calcs (altura, largura){
    let area = largura*altura;
    let perimetro = (largura*2)+(altura*2);
    return{
        area,
        perimetro
    };
}
let largura1 = prompt('Informe a largura do retângulo: ');
let altura1 = prompt('Informe a altura do retângulo: ');
let calculos = calcs(altura1, largura1);
console.log(`Para um retângulo ${largura1} por ${altura1}, a área é ${calculos.area} e o perímetro é ${calculos.perimetro}`);
console.log('-------------------------')
console.log('');

// Crie uma função que mostre na tela a área e o perímetro de uma sala circular, utilizando seu raio que será fornecido como parâmetro. Considere Pi = 3,14.
console.log('Crie uma função que mostre na tela a área e o perímetro de uma sala circular, utilizando seu raio que será fornecido como parâmetro. Considere Pi = 3,14.')
function areaPerimetro(raio){
    let area = (raio*raio)*3.14;
    let perimetro = (raio*2)*3.14;
    return{
        area, 
        perimetro
    };
}
let raioCirculo = prompt('Informe o raio do circulo em centímetros para descobrir sua área e perímetro: ')
let result1 = areaPerimetro(raioCirculo);
console.log(`Para um circulo com raio de ${raioCirculo}, a área é ${result1.area} e o perímetro é ${result1.perimetro}`);
console.log('-------------------------')
console.log('');

// Crie uma função que mostre na tela a tabuada de um número dado como parâmetro.
console.log('Crie uma função que mostre na tela a tabuada de um número dado como parâmetro.')
function tabuada(num2){
    for(let i = 1; i < 11; i++){
        let resultado = num2*i;
        console.log(`${num2}x${i}=${resultado}`);
    }
}
let num2 = prompt('Informe um número para descobrir sua tabuada: ')
tabuada(num2);

console.log('-------------------------')