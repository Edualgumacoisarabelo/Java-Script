const quantiahamburguer = 4;
const quantiabebida = 6;
let entrega = true;
const valorhamburguer = 25;
const valorbebida = 7;

function calcularHamburguer(quantiahamburguer, valorhamburguer) {
    return quantiahamburguer*valorhamburguer
}

function calcularBebida(quantiabebida,valorbebida) {
    return quantiabebida*valorbebida
}

function calcularEntrega(entrega) { 
    if(entrega = true) {
        entrega = 10
    } else {
        entrega = 0
    }
}

function finalizarPedido(quantiahamburguer, valorhamburguer, quantiabebida, valorbebida, entrega) {
    const totalHamburguer = calcularHamburguer(quantiahamburguer, valorhamburguer);
    const totalbebida = calcularBebida (quantiabebida, valorbebida);
    const totalentrega = calcularEntrega(entrega);
    return (totalHamburguer + totalbebida + totalentrega)
}
console.log("Pedido de uma Hamburgueria")
console.log(finalizarPedido(quantiahamburguer, valorhamburguer, quantiabebida, valorbebida, entrega));