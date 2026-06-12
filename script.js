// Input Elements
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("add-btn");

// Summary Elements
const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");

// Transaction List
const transactionList = document.getElementById("transaction-list");

// Store Transactions
let transactions = [];

// Add Transaction Event
addBtn.addEventListener("click", function () {

    const description = descriptionInput.value.trim();
    const amount = amountInput.value.trim();

    // Validation
    if (description === "" || amount === "") {
        alert("Please fill all fields");
        return;
    }

    // Get Selected Radio Button
    const type = document.querySelector(
        'input[name="type"]:checked'
    ).value;

    // Create Transaction Object
    const transaction = {
        id: Date.now(),
        description: description,
        amount: Number(amount),
        type: type,
        date: new Date().toLocaleString()
    };

 transactions.push(transaction);

saveTransactions();

displayTransaction(transaction);

updateSummary();

    // Clear Inputs
    descriptionInput.value = "";
    amountInput.value = "";
});

// Display Transaction
function displayTransaction(transaction) {

    const li = document.createElement("li");

    // Add CSS Class
    if (transaction.type === "income") {
        li.classList.add("income-item");
    } else {
        li.classList.add("expense-item");
    }

    li.innerHTML = `
        <div>
            <strong>
                ${transaction.type === "income" ? "💰" : "💸"}
                ${transaction.description}
                ${transaction.type === "income" ? "+" : "-"}
                ₹${transaction.amount.toLocaleString()}
            </strong>
            <br>
            <small>${transaction.date}</small>
        </div>

        <button class="delete-btn">❌</button>
    `;

    // Delete Button
    const deleteBtn = li.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function () {

        transactions = transactions.filter(
    item => item.id !== transaction.id
);

saveTransactions();

li.remove();

updateSummary();
    });

    transactionList.appendChild(li);
}

// Update Income, Expense & Balance
function updateSummary() {

    let income = 0;
    let expense = 0;

    for (let transaction of transactions) {

        if (transaction.type === "income") {
            income += transaction.amount;
        }
        else {
            expense += transaction.amount;
        }
    }

    const balance = income - expense;

    incomeElement.textContent =
        `₹${income.toLocaleString()}`;

    expenseElement.textContent =
        `₹${expense.toLocaleString()}`;

    balanceElement.textContent =
        `₹${balance.toLocaleString()}`;
}
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}
function loadTransactions() {

    const storedTransactions =
        localStorage.getItem("transactions");

    if (storedTransactions) {

        transactions =
            JSON.parse(storedTransactions);

        for (let transaction of transactions) {

            displayTransaction(transaction);

        }

        updateSummary();
    }
}
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function loadTransactions() {

    const storedTransactions =
        localStorage.getItem("transactions");

    if (storedTransactions) {

        transactions =
            JSON.parse(storedTransactions);

        for (let transaction of transactions) {

            displayTransaction(transaction);

        }

        updateSummary();
    }
}

loadTransactions();