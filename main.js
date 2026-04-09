const generateBtn = document.getElementById('generate');
const copyBtn = document.getElementById('copy');
const numbersContainer = document.getElementById('numbers');

const colors = ['#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3'];

function generateNumbers() {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    return Array.from(numbers);
}

function displayNumbers(numbers) {
    numbersContainer.innerHTML = '';
    numbers.forEach((number, index) => {
        const numberEl = document.createElement('div');
        numberEl.classList.add('number');
        numberEl.textContent = number;
        numberEl.style.backgroundColor = colors[index];
        numberEl.style.animationDelay = `${index * 0.1}s`;
        numbersContainer.appendChild(numberEl);
    });
}

function copyToClipboard() {
    const numbers = Array.from(numbersContainer.children).map(el => el.textContent).join(', ');
    if (numbers) {
        navigator.clipboard.writeText(numbers).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        });
    }
}

generateBtn.addEventListener('click', () => {
    const numbers = generateNumbers();
    displayNumbers(numbers);
});

copyBtn.addEventListener('click', copyToClipboard);