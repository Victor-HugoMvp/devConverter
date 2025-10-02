const form = document.getElementById('form');
form.addEventListener('submit', handleSubmit);

const inputValue = document.getElementById('value-real');
const selectCurrency = document.getElementById('currency');
const result= document.getElementById('result');
let valueConverted = 0;

function handleSubmit(e){
    e.preventDefault();


if(!inputValue.value || inputValue.value< 0) {
    alert('Informe um valor correto!');
    return;
} else if(!selectCurrency.value) {
    alert('Escolha uma moeda! ');
    return;
}

converter();
};

function converter(){
    if(selectCurrency.value === 'eur'){
        valueConverted = inputValue.value / 6.24;
        result.innerHTML = valueFormatter('pt-BR', 'EUR');

        animateResult();
    } else if(selectCurrency.value === 'dol') {
        valueConverted = inputValue.value / 5.32;
         result.innerHTML = valueFormatter('en-US', 'USD');

         animateResult();
    }

    inputValue = ' ';
    selectCurrency= ' '; 
};

function valueFormatter(Locale, currency ){
    const value = valueConverted.toLocaleString(`${Locale}`, {style: 'currency', currency: `${currency}`});
    return `<span>🤑</span> ${value} <span>🤑</span>`;
};

function animateResult(){
    return result.animate([
        {transform: 'translateY(-150px)'},
        {transform: 'translateY(0px)'},
    ], {duration: 500});
};