const preco = 12
const quantidade = 5
const cliente = "Ronaldo"
const valorcomDesconto = calcularDesconto(subtotal)
const subtotal = calcularSubtotal(preco, quantidade)

function calcularSubtotal(preco, quantidade) {
    return preco * quantidade
}

function calcularDesconto(subtotal) {
    if (subtotal < 200){
        return 0
    }
    
    if (subtotal >= 200 && subtotal < 500) {
        return 0,1
    }

    if (subtotal >= 500) {
        return 0,2
    }
}

function calcularFrete(valorcomDesconto) {
    if (valorcomDesconto < 300) {
        return 25
    } else {
        return 0
    }
}

function calculoValorFinal(preco, quantidade, valorcomDesconto, subtotal) {
    const produto = calcularSubtotal(preco, quantidade);
    const desconto = calcularDesconto(subtotal);
    const frete = calcularDesconto(valorcomDesconto);
    return (produto - desconto) + frete
}

function gerarResumo(cliente, preco, quantidade, subtotal, valorcomDesconto) {
    return "O ", cliente, "comprou ", quantidade, "itens por ", preco, subtotal, valorcomDesconto;

}
console.log("Resumo de uma Venda")
console.log(gerarResumo(cliente, preco, quantidade, subtotal, valorcomDesconto))