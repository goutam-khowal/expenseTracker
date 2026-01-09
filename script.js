// Initializing DOM Elements
const expenseForm = document.getElementById("form");
const descriptionInput = document.getElementById("description");
const categoryInput = document.getElementById("category");
const amountInput = document.getElementById("amount");

const expenseList = document.getElementById("expense-list");
const totalAmountDisplay = document.getElementById("total-amount");

expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (descriptionInput && amountInput && categoryInput) {
    const date = new Date().getTime();
    const expenseObj = {
      id: date,
      description: descriptionInput.value,
      category: categoryInput.value,
      amount: Number.parseFloat(amountInput.value),
    };
    setLocalStorage(expenseObj);
  } else {
    alert("Invalid / Missing Inputs");
    expenseForm.reset();
    return;
  }
});

function setLocalStorage(newExpense) {
  expenseForm.reset();

  const savedList = JSON.parse(localStorage.getItem("savedList")) || [];

  savedList.push(newExpense);

  const updatedList = JSON.stringify(savedList);

  localStorage.setItem("savedList", updatedList);

  loadExpenses();
}

function loadExpenses() {
  const savedList = JSON.parse(localStorage.getItem("savedList")) || [];
  expenseList.innerHTML = "";
  let total = 0;

  savedList.forEach((entry) => {
    const formattedAmount = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(entry.amount);

    const tr = document.createElement("tr");

    const td1 = document.createElement("td");
    td1.setAttribute("data-label", "Description");
    td1.innerText = entry.description;

    const td2 = document.createElement("td");
    td2.setAttribute("data-label", "Category");
    td2.innerText = entry.category;

    const td3 = document.createElement("td");
    td3.setAttribute("data-label", "Amount");
    td3.className = "amount-cell";
    td3.innerText = formattedAmount;

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    expenseList.appendChild(tr);

    total += entry.amount;
  });

  const formattedTotal = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(total);
  totalAmountDisplay.innerText = formattedTotal;
}

loadExpenses();
