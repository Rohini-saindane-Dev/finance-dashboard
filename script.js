
let MyTransactions = [
    { date: "2026-04-01", amount: 10000, category: "office salary", type: "income" },
    { date: "2026-04-03", amount: 300, category: "Food", type: "expense" },
    { date: "2026-04-05", amount: 1200, category: "Shopping", type: "expense" },
    { date: "2026-04-07", amount: 2000, category: "Freelance", type: "income" },
    { date: "2026-04-09", amount: 500, category: "Travel", type: "expense" },
    { date: "2026-04-11", amount: 800, category: "Electricity", type: "expense" },
    { date: "2026-04-13", amount: 600, category: "Mobile Recharge", type: "expense" }
];

function calculateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    MyTransactions.forEach(item => {
        if (item.type === "income") {
            totalIncome += item.amount;
        } else {
            totalExpense += item.amount;
        }
    });

    let totalBalance = totalIncome - totalExpense;

    document.getElementById("income").innerText = totalIncome;
    document.getElementById("expense").innerText = totalExpense;
    document.getElementById("balance").innerText = totalBalance;
}

calculateSummary();



let roleDropdown = document.getElementById("role");

roleDropdown.addEventListener("change", function () {

    let selectedRole = roleDropdown.value;

    if (selectedRole === "viewer") {
        alert("You are in view mode");
    } else {
        alert("Admin access enabled");
    }
});



function showTransactions(data) {

    let tableBody = document.querySelector("#transactionTable tbody");

    tableBody.innerHTML = "";

    data.forEach(item => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.date}</td>
            <td>${item.amount}</td>
            <td>${item.category}</td>
            <td>${item.type}</td>
        `;

        tableBody.appendChild(row);
    });
}

showTransactions(MyTransactions);


let searchInput = document.getElementById("search");

searchInput.addEventListener("keyup", function () {

    let value = searchInput.value.toLowerCase();

    let filtered = MyTransactions.filter(item =>
        item.category.toLowerCase().includes(value)
    );

    showTransactions(filtered);
});

let expenseCategories = {};
MyTransactions.forEach(item => {
    if(item.type === "expense") {
        expenseCategories[item.category] = (expenseCategories[item.category] || 0) + item.amount;
    }
});

let chartDiv = document.querySelector(".chart");
chartDiv.innerHTML = "<h3>Expenses by Category</h3>";

for (let cat in expenseCategories) {
    let barContainer = document.createElement("div");
    barContainer.style.margin = "8px 0";

    let barLabel = document.createElement("span");
    barLabel.innerText = `${cat} : ₹${expenseCategories[cat]}`;
    barLabel.style.display = "inline-block";
    barLabel.style.width = "120px";

    let bar = document.createElement("div");
    bar.style.display = "inline-block";
    bar.style.height = "20px";
    bar.style.width = `${expenseCategories[cat] / 20}px`; 
    bar.style.backgroundColor = "#32caf0";
    bar.style.borderRadius = "5px";

    barContainer.appendChild(barLabel);
    barContainer.appendChild(bar);
    chartDiv.appendChild(barContainer);
}

let highestCategory = Object.keys(expenseCategories).reduce((a,b) => 
    expenseCategories[a] > expenseCategories[b] ? a : b
);


let totalIncome = MyTransactions.filter(t => t.type === "income")
                                .reduce((sum,t) => sum + t.amount, 0);
let totalExpense = Object.values(expenseCategories).reduce((sum,v) => sum + v, 0);


let insightsDiv = document.querySelector(".insights");
insightsDiv.innerHTML = `
    <h3>Insights</h3>
    <p>Total Income: ₹${totalIncome}</p>
    <p>Total Expense: ₹${totalExpense}</p>
    <p>Highest Spending Category: ${highestCategory}</p>
`;