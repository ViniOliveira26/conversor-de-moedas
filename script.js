const converter = document.getElementById("btn")
const resultado = document.getElementById("resultado")
const moeda = document.getElementById("moedas")
const reais = document.getElementById("valor-reais")
const agradecimento = document.getElementById("agradecimento")
const dolar = document.getElementById("dolar")
const euro = document.getElementById("euro")


converter.addEventListener("click", function () {

    const valorEmReais = Number(reais.value)
    const moedaEscolhida = (moeda.value)

    const taxas = {
        USD: 5.31,
        EUR: 6.19,
        BRL: 1
    }

    const taxa = taxas[moedaEscolhida]
    const convertido = valorEmReais * taxa

    resultado.innerHTML = `O valor é ${convertido.toFixed(2)}`

    if( moedaEscolhida === "USD") {
        agradecimento.innerHTML = "Taxa: 5.31"
    }

    else if (moedaEscolhida === "EUR") {
        agradecimento.innerHTML = "Taxa: 6.19" 
    }

    else {

         agradecimento.innerHTML = "Taxa: 0"

    }
})
