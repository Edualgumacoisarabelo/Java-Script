console.log("Primeira Questão");
// Primeira Questão - Cadastro de Aluna
const nome = "Ana";
const idade = 16;
const matriculado = true;
const endereço = null;

console.log(nome);
console.log(idade);
console.log(matriculado);
console.log(endereço);

console.log("Tipos:")
console.log(typeof nome);
console.log(typeof idade);
console.log(typeof matriculado);

console.log("\n\n");
// Segunda Questão - Estoque da Cantina
console.log("Segunda Questão");
const estoque = 30;
const venda = 8;
const recebimento = 12;

const posvenda = estoque - venda;
const estoquefinal = posvenda + recebimento;

console.log("Estoque inicial: " + estoque);
console.log("Após a venda:" + posvenda);
console.log("Estoque final: " + estoquefinal);

console.log("\n\n");

// Terceira Questão - Compra de material escolar
console.log("Terceira Questão");
const caderno = 12;
const caneta = 2;
const desconto = 4;

const compra = (caderno * 4 + caneta * 3 - desconto);
const valorpago = compra / 2;

console.log("Valor final da compra: " + compra);
console.log("Cada pessoa paga: " + valorpago);


// Quarta Questão - Comparação com a idade
console.log("\n\n");
console.log("Quarta Questão");
let idade2 = 18;
console.log("É maior ou igual a 18 anos");
console.log("É exatamente 18 anos");
console.log("É diferente de 20 anos");

idade2 = 20;
console.log("É maior ou igual a 18 anos");
console.log("Não é exatamente 18 anos");
console.log("Não é diferente de 20 anos");

// Quinta Questão - Resultado da Avaliação 
console.log("\n\n");
console.log("Quinta Questão");
let nota = 6.9;
if (nota >= 7) {
    console.log("Aluno aprovado");
}
else {
    console.log("Aluno recuperação");
}

nota = 7;
if (nota >= 7) {
    console.log("Aluno aprovado");
}
else {
    console.log("Aluno recuperação");
}

nota = 8;
if (nota >= 7) {
    console.log("Aluno aprovado");
}
else {
    console.log("Aluno recuperação");
}
// Sexta Questão - Frete grátis
console.log("\n\n");
console.log("Sexta Questão");
const frete = 15;
let valorcompra = 99;
const valorcomfrete = valorcompra + frete;

valorcompra = 99;
if (valorcompra < 100) {
    console.log("Valor de compra: " + valorcompra);
    console.log("Preço total: " + valorcomfrete);
}
else {
    console.log("Preço total: " + valorcompra);
}

valorcompra = 100;
if (valorcompra >= 100) {
    console.log("Valor de compra: " + valorcompra);
    console.log("Preço total: " + valorcompra);
}
else {
    console.log("Preço total: " + valorcomfrete);
}

// Sétima Questão - Inscrição em uma oficina
console.log("\n\n")
console.log("Sétima Questão")

let age = 16;
let matricula = true;

if (age >= 16 && matricula === true) {
    console.log("Inscrição permitida")
}
else {
    console.log("Inscrição recusada")
}

age = 16;
matricula = false

if (age >= 16 && matricula === true) {
    console.log("Inscrição permitida")
}
else {
    console.log("Inscrição recusada")
}

age = 15;
matricula = true;

if (age >= 16 && matricula === true) {
    console.log("Inscrição permitida")
}
else {
    console.log("Inscrição recusada")
}

// Oitava Questão - Desconto no Cinema
console.log("\n\n")
console.log("Oitava Questão");

idade3 = 12;

if (idade3 <= 12 || idade3 >= 60) {
    console.log("Ingresso com desconto")
}
else {
    console.log("Ingresso com preço normal")
}

idade3 = 13;

if (idade3 <= 12 || idade3 >= 60) {
    console.log("Ingresso com desconto")
}
else {
    console.log("Ingresso com preço normal")
}

idade3 = 59;

if (idade3 <= 12 || idade3 >= 60) {
    console.log("Ingresso com desconto")
}
else {
    console.log("Ingresso com preço normal")
}

idade3 = 60;

if (idade3 <= 12 || idade3 >= 60) {
    console.log("Ingresso com desconto")
}
else {
    console.log("Ingresso com preço normal")
}

// Nona Questão
console.log("\n\n")
console.log("Nona Questão")

nota1 = 4.9
if (nota1 >= 5 && nota1 <= 9) {
    console.log("Nota dentro da faixa")
}
else {
    console.log("Nota fora da faixa")
}

nota1 = 5;

if (nota1 >= 5 && nota1 <= 9) {
    console.log("Nota dentro da faixa")
}
else {
    console.log("Nota fora da faixa")
}

nota1 = 9;

if (nota1 >= 5 && nota1 <= 9) {
    console.log("Nota dentro da faixa")
}
else {
    console.log("Nota fora da faixa")
}

nota1 = 9.1;

if (nota1 >= 5 && nota1 <= 9) {
    console.log("Nota dentro da faixa")
}
else {
    console.log("Nota fora da faixa")
}

// Décima Questão - Horário da biblioteca
console.log("\n\n")
console.log("Décima Questão")

let hora1 = 7 
if (hora1 >= 8 && hora1 < 17) {
    console.log("Biblioteca aberta")
}
else {
    console.log("Biblioteca fechada")
}

hora1 = 8
if (hora1 < 8 || hora1 >= 17) {
    console.log("Biblioteca fechada")
}

else {
    console.log("Biblioteca aberta")
}

hora1 = 16
if (hora1 < 8 || hora1 >= 17) {
    console.log("Biblioteca fechada")
}

else {
    console.log("Biblioteca aberta")
}

hora1 = 17
if (hora1 < 8 || hora1 >= 17) {
    console.log("Biblioteca fechada")
}

else {
    console.log("Biblioteca aberta")
}
