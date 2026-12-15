const horasTrabalhadas = 6
const valorHora = 800
const salariobruto = 1500

function calcularSalarioBruto (horasTrabalhadas, valorHora) {
    return horasTrabalhadas * valorHora
}

function calcularDescontoSalario (salariobruto) {
    return (salariobruto*10)/100
}

function calcularSalarioLiquido (horasTrabalhadas, valorHora) {
    return calcularSalarioBruto(horasTrabalhadas, valorHora) + calcularDescontoSalario(((salariobruto*10)/10)) 
}

console.log("Salário Líquido")
console.log(calcularSalarioBruto(horasTrabalhadas, valorHora))
console.log(calcularDescontoSalario(salariobruto))
console.log(calcularSalarioLiquido(horasTrabalhadas, valorHora))