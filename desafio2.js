// Criar uma função que exibe "Olá, mundo!" no console.
console.log('Criar uma função que exibe "Olá, mundo!" no console.')
function olaMundo (){
    console.log('Olá Mundo!');
}
olaMundo();
console.log('-------------------')

// Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.
console.log('Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.')
let nome = 'Eduardo';
function olaNome (nome){
    console.log(`Olá, ${nome}`);
}
olaNome(nome);
console.log('-------------------')

// Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.
console.log('Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.')
function dobro (num){
    return console.log(num*2);
}
let num = 2;
dobro(num);
console.log('-------------------')

// Criar uma função que recebe três números como parâmetros e retorna a média deles.
console.log('Criar uma função que recebe três números como parâmetros e retorna a média deles.')
function media (n1, n2, n3){
    media = (n1+n2+n3)/3;
    return media;
}
let n1 = 8;
let n2 = 9;
let n3 = 10;
media(n1, n2, n3);
console.log(media);
console.log('-------------------')

// Criar uma função que recebe dois números como parâmetros e retorna o maior deles.
console.log('Criar uma função que recebe dois números como parâmetros e retorna o maior deles.')
let maiorN;
function maior (n4, n5){
    if(n4 > n5){
        maiorN = n4;
    } else {
        maiorN = n5
    }
    return maiorN;
}
maior(6, 9);
console.log(maiorN)
console.log('-------------------')

// Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo
console.log('Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo')
function mult(n6){
    return resul = n6*n6;
}
mult(5);
console.log(resul);