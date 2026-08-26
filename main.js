const button = document.getElementById("skills-hide");
const block = document.getElementById("skills");

button.addEventListener('click', () => {
    if (!block.classList.contains('off')) {
        block.classList.add('off');
        button.textContent = 'Показать навыки';
    }
    else {
        block.classList.remove('off');
        button.textContent = 'Скрыть навыки'
    }
})

const inputA = document.getElementById('inputA');
const inputB = document.getElementById('inputB');
const resultP = document.getElementById('resultParagraph');
const btnCalc = document.getElementById('btnCalc');

btnCalc.addEventListener('click', () => {
    const valueA = Number(inputA.value);
    const valueB = Number(inputB.value);
    resultP.textContent = `Сумма: ${valueA + valueB}`;
})
