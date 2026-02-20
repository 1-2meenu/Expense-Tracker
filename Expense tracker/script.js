const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const list = document.getElementById("list");

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateValues() {
    const amounts = transactions.map(t => t.amount);
    const total = amounts.reduce((acc, item) => acc + item, 0);
    const inc = amounts.filter(item => item > 0)
                       .reduce((acc, item) => acc + item, 0);
    const exp = amounts.filter(item => item < 0)
                       .reduce((acc, item) => acc + item, 0);

    balance.innerText = total;
    income.innerText = inc;
    expense.innerText = Math.abs(exp);
}

function addTransaction(e) {
    e.preventDefault();

    const transaction = {
        id: Date.now(),
        text: text.value,
        amount: +amount.value
    };

    transactions.push(transaction);
    addTransactionDOM(transaction);
    updateValues();
    localStorage.setItem("transactions", JSON.stringify(transactions));

    text.value = "";
    amount.value = "";
}

function addTransactionDOM(transaction) {
    const li = document.createElement("li");
    li.classList.add(transaction.amount > 0 ? "income" : "expense");

    li.innerHTML = `
        ${transaction.text} 
        <span>₹${transaction.amount}</span>
        <button onclick="removeTransaction(${transaction.id})">x</button>
    `;

    list.appendChild(li);
}

function removeTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    localStorage.setItem("transactions", JSON.stringify(transactions));
    init();
}

function init() {
    list.innerHTML = "";
    transactions.forEach(addTransactionDOM);
    updateValues();
}

form.addEventListener("submit", addTransaction);

init();