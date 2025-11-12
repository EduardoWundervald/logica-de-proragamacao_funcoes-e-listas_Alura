// Faça o download de outro projeto clicando neste link e abra no Visual Studio Code.
// Altere o conteúdo da tag h1 com document.querySelector e atribua o seguinte texto: Hora do Desafio.
console.log('Altere o conteúdo da tag h1 com document.querySelector e atribua o seguinte texto: Hora do Desafio.')
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Hora do Desafio'
console.log('----------------------')

// Crie uma função que exiba no console a mensagem O botão foi clicado sempre que o botão Console for pressionado.
console.log('Crie uma função que exiba no console a mensagem O botão foi clicado sempre que o botão Console for pressionado.')
function cliqueConsole(){
    console.log('O botão foi clicado.');
}
console.log('----------------------')

// Crie uma função que exiba um alerta com a mensagem: Eu amo JS, sempre que o botão Alerta for pressionado.
console.log('Crie uma função que exiba um alerta com a mensagem: Eu amo JS, sempre que o botão Alerta for pressionado.')
function cliqueAlerta(){
    alert('Eu amo JS');
}
console.log('----------------------')

// Crie uma função que é executada quando o botão prompt é clicado, perguntando o nome de uma cidade do Brasil. Em seguida, exiba um alerta com a mensagem concatenando a resposta com o texto: Estive em {cidade} e lembrei de você.
console.log('Crie uma função que é executada quando o botão prompt é clicado, perguntando o nome de uma cidade do Brasil. Em seguida, exiba um alerta com a mensagem concatenando a resposta com o texto: Estive em {cidade} e lembrei de você.')
function promptCidade(){
    let cidade = prompt('Informe a cidade em que esteve:');
    alert(`Estive em ${cidade} e lembrei de você`)
}
console.log('----------------------')

// Ao clicar no botão soma, peça 2 números inteiros e exiba o resultado da soma em um alerta.
console.log('Ao clicar no botão soma, peça 2 números inteiros e exiba o resultado da soma em um alerta.')
function soma(){
    let num1 = parseInt(prompt('Informe um número: '));
    let num2 = parseInt(prompt('informe outro número: '));
    let result = num1 + num2;
    alert(`A soma de ${num1} e ${num2} é ${result}`);
}
