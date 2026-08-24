const EXPENSE_API =
    "http://localhost:5000/api/expenses";

const INCOME_API =
    "http://localhost:5000/api/incomes";



let expenses = [];

let incomes = [];

let editId = null;



let pieChart = null;

let barChart = null;

let incomeExpenseChart = null;


async function loadExpenses() {

    try {

        const response =
            await fetch(EXPENSE_API);


        if (!response.ok) {

            throw new Error(
                "Failed to fetch expenses"
            );

        }


        expenses =
            await response.json();


        displayExpenses();

        updateDashboard();

        updateCharts();


    } catch (error) {

        console.error(
            "Error loading expenses:",
            error
        );

    }

}


async function loadIncomes() {

    try {

        const response =
            await fetch(INCOME_API);


        if (!response.ok) {

            throw new Error(
                "Failed to fetch incomes"
            );

        }


        incomes =
            await response.json();


        displayIncomes();

        updateDashboard();

        updateCharts();


    } catch (error) {

        console.error(
            "Error loading incomes:",
            error
        );

    }

}


async function addIncome() {

    const input =
        document.getElementById(
            "incomeAmount"
        );


    if (!input) {

        alert(
            "Income input not found!"
        );

        return;

    }


    const amount =
        Number(input.value);


    if (amount <= 0) {

        alert(
            "Please enter a valid income amount!"
        );

        return;

    }


    try {

        const response =
            await fetch(
                INCOME_API,
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify({
                            amount: amount
                        })

                }
            );


        const result =
            await response.json();


        if (!response.ok) {

            throw new Error(
                result.message ||
                "Failed to add income"
            );

        }


        input.value = "";


        await loadIncomes();


        alert(
            "Income added successfully!"
        );


    } catch (error) {

        console.error(
            "Error adding income:",
            error
        );


        alert(
            "Unable to add income.\n\n" +
            error.message
        );

    }

}


function displayIncomes() {

    const incomeList =
        document.getElementById(
            "incomeList"
        );


    if (!incomeList) {

        return;

    }


    incomeList.innerHTML = "";


    if (incomes.length === 0) {

        incomeList.innerHTML =
            '<p class="empty-message">' +
            'No income added yet.' +
            '</p>';

        return;

    }


    incomes.forEach(
        function (income) {

            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "expense-item";


            const incomeId =
                String(income._id);


            let incomeDate = "";


            if (income.createdAt) {

                incomeDate =
                    new Date(
                        income.createdAt
                    ).toLocaleDateString();

            }


            div.innerHTML = `

                <div class="expense-info">

                    <span class="expense-name">
                        Income
                    </span>

                    <span class="expense-amount">
                        ₹${Number(income.amount)}
                    </span>

                </div>


                <div class="expense-details">

                    Added:
                    ${incomeDate}

                </div>


                <div class="action-buttons">

                    <button
                        class="delete-btn"
                        onclick="deleteIncome('${incomeId}')"
                    >
                        Delete
                    </button>

                </div>

            `;


            incomeList.appendChild(div);

        }
    );

}


async function deleteIncome(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this income?"
        );


    if (!confirmDelete) {

        return;

    }


    try {

        const response =
            await fetch(
                `${INCOME_API}/${id}`,
                {
                    method: "DELETE"
                }
            );


        const text =
            await response.text();


        let result = {};


        try {

            result =
                JSON.parse(text);

        } catch {

            result = {
                message: text
            };

        }


        if (!response.ok) {

            throw new Error(
                result.message ||
                "Failed to delete income"
            );

        }


        await loadIncomes();


        alert(
            "Income deleted successfully!"
        );


    } catch (error) {

        console.error(
            "Error deleting income:",
            error
        );


        alert(
            "Delete failed.\n\n" +
            error.message
        );

    }

}


async function addExpense() {

    const name =
        document
            .getElementById(
                "expenseName"
            )
            .value
            .trim();


    const amount =
        Number(
            document
                .getElementById(
                    "expenseAmount"
                )
                .value
        );


    const category =
        document
            .getElementById(
                "expenseCategory"
            )
            .value;


    const date =
        document
            .getElementById(
                "expenseDate"
            )
            .value;


    if (
        name === "" ||
        amount <= 0 ||
        category === "" ||
        date === ""
    ) {

        alert(
            "Please fill all fields!"
        );

        return;

    }


    const expense = {

        name: name,

        amount: amount,

        category: category,

        date: date

    };


    try {

        let response;


        if (editId) {

            response =
                await fetch(
                    `${EXPENSE_API}/${editId}`,
                    {

                        method: "PUT",

                        headers: {

                            "Content-Type":
                                "application/json"

                        },

                        body:
                            JSON.stringify(
                                expense
                            )

                    }
                );

        }


        // ADD

        else {

            response =
                await fetch(
                    EXPENSE_API,
                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json"

                        },

                        body:
                            JSON.stringify(
                                expense
                            )

                    }
                );

        }


        const result =
            await response.json();


        if (!response.ok) {

            throw new Error(
                result.message ||
                "Failed to save expense"
            );

        }


        editId = null;


        const button =
            document.getElementById(
                "addButton"
            );


        if (button) {

            button.innerText =
                "Add Expense";

        }


        clearForm();


        await loadExpenses();


    } catch (error) {

        console.error(
            "Error saving expense:",
            error
        );


        alert(
            "Unable to save expense.\n\n" +
            error.message
        );

    }

}

function displayExpenses() {

    displayFilteredExpenses(
        expenses
    );

}


function filterExpenses() {

    const searchInput =
        document.getElementById(
            "searchExpense"
        );


    const categoryInput =
        document.getElementById(
            "filterCategory"
        );


    const search =
        searchInput
            ? searchInput.value
                .toLowerCase()
                .trim()
            : "";


    const category =
        categoryInput
            ? categoryInput.value
            : "";


    const filteredExpenses =
        expenses.filter(
            function (expense) {

                const name =
                    String(
                        expense.name
                    )
                    .toLowerCase();


                const matchesSearch =
                    name.includes(search);


                const matchesCategory =
                    category === "" ||
                    expense.category ===
                    category;


                return (
                    matchesSearch &&
                    matchesCategory
                );

            }
        );


    displayFilteredExpenses(
        filteredExpenses
    );

}


function displayFilteredExpenses(
    filteredExpenses
) {

    const expenseList =
        document.getElementById(
            "expenseList"
        );


    if (!expenseList) {

        return;

    }


    expenseList.innerHTML = "";


    if (
        filteredExpenses.length === 0
    ) {

        expenseList.innerHTML =
            '<p class="empty-message">' +
            'No matching expenses found.' +
            '</p>';

        return;

    }


    filteredExpenses.forEach(
        function (expense) {

            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "expense-item";


            const expenseId =
                String(expense._id);


            div.innerHTML = `

                <div class="expense-info">

                    <span class="expense-name">
                        ${expense.name}
                    </span>

                    <span class="expense-amount">
                        ₹${Number(expense.amount)}
                    </span>

                </div>


                <div class="expense-details">

                    Category:
                    ${expense.category}

                    <br>

                    Date:
                    ${expense.date}

                </div>


                <div class="action-buttons">

                    <button
                        class="edit-btn"
                        onclick="editExpense('${expenseId}')"
                    >
                        Edit
                    </button>


                    <button
                        class="delete-btn"
                        onclick="deleteExpense('${expenseId}')"
                    >
                        Delete
                    </button>

                </div>

            `;


            expenseList.appendChild(div);

        }
    );

}


function editExpense(id) {

    const expense =
        expenses.find(
            function (item) {

                return String(item._id) ===
                    String(id);

            }
        );


    if (!expense) {

        alert(
            "Expense not found!"
        );

        return;

    }


    document
        .getElementById(
            "expenseName"
        )
        .value =
        expense.name;


    document
        .getElementById(
            "expenseAmount"
        )
        .value =
        expense.amount;


    document
        .getElementById(
            "expenseCategory"
        )
        .value =
        expense.category;


    document
        .getElementById(
            "expenseDate"
        )
        .value =
        expense.date;


    editId =
        String(id);


    const button =
        document.getElementById(
            "addButton"
        );


    if (button) {

        button.innerText =
            "Update Expense";

    }


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


async function deleteExpense(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this expense?"
        );


    if (!confirmDelete) {

        return;

    }


    try {

        const response =
            await fetch(
                `${EXPENSE_API}/${id}`,
                {
                    method: "DELETE"
                }
            );


        const text =
            await response.text();


        let result = {};


        try {

            result =
                JSON.parse(text);

        } catch {

            result = {
                message: text
            };

        }


        if (!response.ok) {

            throw new Error(
                result.message ||
                "Failed to delete expense"
            );

        }


        await loadExpenses();


        alert(
            "Expense deleted successfully!"
        );


    } catch (error) {

        console.error(
            "Error deleting expense:",
            error
        );


        alert(
            "Delete failed.\n\n" +
            error.message
        );

    }

}


function updateDashboard() {

    let totalExpenses = 0;

    let totalIncome = 0;


    expenses.forEach(
        function (expense) {

            totalExpenses +=
                Number(
                    expense.amount
                );

        }
    );


    incomes.forEach(
        function (income) {

            totalIncome +=
                Number(
                    income.amount
                );

        }
    );


    const balance =
        totalIncome -
        totalExpenses;


    const totalIncomeElement =
        document.getElementById(
            "totalIncome"
        );


    const totalAmountElement =
        document.getElementById(
            "totalAmount"
        );


    const remainingBalanceElement =
        document.getElementById(
            "remainingBalance"
        );


    const totalTransactionsElement =
        document.getElementById(
            "totalTransactions"
        );


    if (totalIncomeElement) {

        totalIncomeElement.innerText =
            `₹${totalIncome}`;

    }


    if (totalAmountElement) {

        totalAmountElement.innerText =
            `₹${totalExpenses}`;

    }


    if (remainingBalanceElement) {

        remainingBalanceElement.innerText =
            `₹${balance}`;

    }


    if (totalTransactionsElement) {

        totalTransactionsElement.innerText =
            expenses.length;

    }

}


function clearForm() {

    document
        .getElementById(
            "expenseName"
        )
        .value = "";


    document
        .getElementById(
            "expenseAmount"
        )
        .value = "";


    document
        .getElementById(
            "expenseCategory"
        )
        .value = "";


    document
        .getElementById(
            "expenseDate"
        )
        .value = "";

}


function getCategoryTotals() {

    const categories = {

        Food: 0,

        Travel: 0,

        Shopping: 0,

        Bills: 0,

        Other: 0

    };


    expenses.forEach(
        function (expense) {

            if (
                categories[
                    expense.category
                ] !== undefined
            ) {

                categories[
                    expense.category
                ] +=
                    Number(
                        expense.amount
                    );

            }

        }
    );


    return categories;

}


function updateCharts() {

    const pieCanvas =
        document.getElementById(
            "expensePieChart"
        );


    const barCanvas =
        document.getElementById(
            "expenseBarChart"
        );


    const incomeExpenseCanvas =
        document.getElementById(
            "incomeExpenseChart"
        );


    if (
        typeof Chart ===
        "undefined"
    ) {

        console.error(
            "Chart.js is not loaded"
        );

        return;

    }


    const categoryTotals =
        getCategoryTotals();


    const labels =
        Object.keys(
            categoryTotals
        );


    const data =
        Object.values(
            categoryTotals
        );




    if (pieChart) {

        pieChart.destroy();

    }


    if (pieCanvas) {

        pieChart =
            new Chart(
                pieCanvas,
                {

                    type: "pie",

                    data: {

                        labels: labels,

                        datasets: [{

                            data: data,

                            backgroundColor: [

                                "#6366f1",

                                "#22c55e",

                                "#f59e0b",

                                "#ef4444",

                                "#8b5cf6"

                            ]

                        }]

                    },

                    options: {

                        responsive: true

                    }

                }
            );

    }



    if (barChart) {

        barChart.destroy();

    }


    if (barCanvas) {

        barChart =
            new Chart(
                barCanvas,
                {

                    type: "bar",

                    data: {

                        labels: labels,

                        datasets: [{

                            label:
                                "Expenses (₹)",

                            data: data,

                            backgroundColor:
                                "#6366f1",

                            borderRadius: 8

                        }]

                    },

                    options: {

                        responsive: true,

                        scales: {

                            y: {

                                beginAtZero:
                                    true

                            }

                        }

                    }

                }
            );

    }



    if (
        incomeExpenseChart
    ) {

        incomeExpenseChart.destroy();

    }


    if (
        incomeExpenseCanvas
    ) {

        let totalIncome = 0;

        let totalExpenses = 0;


        incomes.forEach(
            function (income) {

                totalIncome +=
                    Number(
                        income.amount
                    );

            }
        );


        expenses.forEach(
            function (expense) {

                totalExpenses +=
                    Number(
                        expense.amount
                    );

            }
        );


        incomeExpenseChart =
            new Chart(
                incomeExpenseCanvas,
                {

                    type: "bar",

                    data: {

                        labels: [
                            "Income",
                            "Expenses"
                        ],

                        datasets: [{

                            label:
                                "Amount (₹)",

                            data: [

                                totalIncome,

                                totalExpenses

                            ],

                            backgroundColor: [

                                "#22c55e",

                                "#ef4444"

                            ],

                            borderRadius: 8

                        }]

                    },

                    options: {

                        responsive: true,

                        plugins: {

                            legend: {

                                display: false

                            }

                        },

                        scales: {

                            y: {

                                beginAtZero:
                                    true

                            }

                        }

                    }

                }
            );

    }

}

async function loadEverything() {

    await loadExpenses();

    await loadIncomes();

}


loadEverything();