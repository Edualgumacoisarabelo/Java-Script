const celsius = 20

function convertertemperatura(celsius) {
    return (celsius*1.8) + 32
}

function classificarTemperatura(celsius) {
    if(celsius < 15) {
        return "Frio"
    }

    if(celsius >=15 && celsius <= 25) {
        return "Agradável"
    } else {
        return "Quente"
    }

function exibirTemperatura(celsius) {
    const Fahrenheit = convertertemperatura(celsius);
    const temperatura = classificarTemperatura(celsius);
    return celsius, convertertemperatura(celsius), classificarTemperatura(celsius);
}

}
console.log("Conversão e Classificação de Temperatura");
console.log("Temperatura em Celsius:", celsius);
console.log("Temperatura em Fahrenheint:", convertertemperatura(celsius));
console.log("Classificação:", classificarTemperatura(celsius))