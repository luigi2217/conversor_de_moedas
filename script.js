const form = document.getElementById('form');
const inputValue = document.getElementById('value-real');
const selectedCurrency = document.getElementById('currency');
const result = document.getElementById('result');

form.addEventListener('submit', handleSubmit);

function handleSubmit(e) {
    e.preventDefault();

    const value = Number(inputValue.value);

    if (!inputValue.value || Number.isNaN(value) || value <= 0) {
        alert('Informe um valor correto!');
        return;
    }

    if (!selectedCurrency.value) {
        alert('Escolha uma moeda!');
        return;
    }

    const convertedValue = converter(value);
    result.textContent = `Valor convertido: R$ ${convertedValue.toFixed(2)}`;
    animateResult();
}

function converter(value) {
    const rates = {
        USD: 5.85,
        EUR: 6.20,
        GBP: 7.35,
        JPY: 0.04
    };

    const currency = selectedCurrency.value.toUpperCase();

    if (rates[currency]) {
        return value / rates[currency];
    }

    return value;
};

function animateResult() {
    result.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1.05)' },
        { transform: 'scale(1)' }
    ], {
        duration: 500,
        easing: 'ease-in-out'
    });
};