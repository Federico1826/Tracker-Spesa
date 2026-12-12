/* =========================================
   1. ELEMENTI HTML - ENTRATE
   ========================================= */

const incomeAmountInput = document.getElementById('incomeAmount');
const incomeDescriptionInput = document.getElementById('incomeDescription');
const incomeDateInput = document.getElementById('incomeDate');
const addIncomeButton = document.getElementById('incomeButton');
const incomeList = document.getElementById('incomeList');

/* =========================================
   2. ELEMENTI HTML - SPESE
   ========================================= */

const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const categorySelect = document.getElementById('category');
const dateInput = document.getElementById('date');
const addBtn = document.getElementById('addBtn');
const expenseList = document.getElementById('expenseList');

/* =========================================
   3. ELEMENTI HTML - FILTRI E GRAFICO
   ========================================= */

// Filtri delle spese
const filterCategory = document.getElementById('filterCategory');
const filterMonth = document.getElementById('filterMonth');
const resetFiltersBtn = document.getElementById('resetFilters');

// Filtri delle entrate
const filterIncomeMonth = document.getElementById('filterIncomeMonth');
const searchIncomeInput = document.getElementById('searchIncome');
const resetIncomeFiltersBtn = document.getElementById('resetIncomeFilters');

// Grafico delle spese
const chartCanvas = document.getElementById('expenseChart');

// Grafico comparativo entrate e uscite
const filterYear = document.getElementById('filterYear');
const annualChartCanvas = document.getElementById('annualChart');

// Filtro anno
const filterExpenseYear = document.getElementById("filterExpenseYear");
// Elementi della navigazione mobile
const mobileNavButtons = document.querySelectorAll(".mobile-nav-button");
const mobileViews = document.querySelectorAll(".mobile-view");



/* =========================================
   4. ELEMENTI HTML - RIEPILOGO FINANZIARIO
   ========================================= */

const totalEl = document.getElementById('total');
const totalTitle = document.getElementById('totalTitle');

const totalIncomeEl = document.getElementById('totalIncome');
const totalExpensesEl = document.getElementById('totalExpense');
const balanceEl = document.getElementById('balance');

// Totale delle entrate filtrate
const totalIncomeTitle = document.getElementById('totalIncomeTitle');
const filteredIncomeTotalEl = document.getElementById('filteredIncomeTotal');

// Riepilogo finanziario annuale
const annualIncomeEl = document.getElementById('annualIncome');
const annualExpensesEl = document.getElementById('annualExpenses');
const annualBalanceEl = document.getElementById('annualBalance');


/* =========================================
   5. ELEMENTI HTML - BUDGET MENSILE
   ========================================= */

const budgetMonthInput = document.getElementById('budgetMonth');
const budgetAmountInput = document.getElementById('budgetAmount');
const saveBudgetBtn = document.getElementById('saveBudgetBtn');

const monthlyBudgetEl = document.getElementById('monthlyBudget');
const monthlyExpensesEl = document.getElementById('monthlyExpenses');
const remainingBudgetEl = document.getElementById('remainingBudget');

const budgetProgressBar = document.getElementById('budgetProgressBar');
const budgetPercentageEl = document.getElementById('budgetPercentage');
const budgetWarningEl = document.getElementById('budgetWarning');

/* =========================================
   6. INIZIALIZZAZIONE DELL'APPLICAZIONE
   ========================================= */

/* =========================================
   7. ARRAY DEI DATI
   ========================================= */

let expenses = []; // Array delle entrate
let incomes = []; // Array delle uscite

/* =========================================
   7.5 OGGETTO CONTENENTE I BUDGET MENSILI
   =========================================*/

let budgets = {}; // Oggetto budget mensili

/* =========================================
   8. VARIABILI DI STATO
   ========================================= */

// Memorizza l'ID della spesa in modifica
let editingId = null;

// Memorizza l'ID dell'entrate in modifica
let editingIncomeId = null;

// Memorizza l'istanza del grafico Char.js
let expenseChart = null;
let annualChart = null;

/* =========================================
   9. FUNZIONI DI UTILITÀ
   ========================================= */

// Restituisce la data corrente nel formato YYYY-MM-DD
function getTodayDate() {
   const today = new Date();

   const year = today.getFullYear();
   const month = String(today.getMonth() + 1).padStart(2, "0");
   const day = String(today.getDate()).padStart(2, "0");

   return `${year}-${month}-${day}`;
}

/* =========================================
   10. NAVIGAZIONE TRA LE SCHERMATE
   ========================================= */

function showMobileView(viewName) {

   // Mostro la schermata richiesta e nascondo le altre
   mobileViews.forEach(view => {
      const isActive = view.dataset.view === viewName;
      view.classList.toggle("active", isActive);
   });

   // Aggiorno lo stato visivo e accessibile dei pulsanti
   mobileNavButtons.forEach(button => {
      const isActive = button.dataset.viewTarget === viewName;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
   });

   // Ridimensiono il grafico dopo aver mostrato la schermata
   requestAnimationFrame(() => {
      if (viewName === "expenses" && expenseChart) {
         expenseChart.resize();
      }

      if (viewName === "charts" && annualChart) {
         annualChart.resize();
      }
   });
}

/* =========================================
   11. EVENT LISTENER
   ========================================= */

// Gestione delle spese
addBtn.addEventListener("click", addExpense);
addIncomeButton.addEventListener("click", addIncome);

// Gestione dei filtri
filterCategory.addEventListener("change", renderExpenses);

resetFiltersBtn.addEventListener("click", resetFilters);

// Gestione dei filtri delle entrate
searchIncomeInput.addEventListener("input", renderIncomes);
resetIncomeFiltersBtn.addEventListener("click", resetIncomeFilters);
filterIncomeMonth.addEventListener("change", renderIncomes);

// Gestione del budget mensile
saveBudgetBtn.addEventListener("click", setMonthlyBudget);
budgetMonthInput.addEventListener("change", renderMonthlyBudget);

filterMonth.addEventListener("change", () => {
   // Allineo l'anno selezionato al mese scelto
   populateExpenseYearFilter();
   renderExpenses();
});

filterExpenseYear.addEventListener("change", () => {
   // Rimuovo il mese per mostrare tutto l'anno selezionato
   filterMonth.value = "";
   renderExpenses();
});

// Gestione del filtro del grafico annuale
filterYear.addEventListener("change", () => {

   const year = Number(filterYear.value);

   renderAnnualChart(year);
});

// Gestione della navigazione mobile
mobileNavButtons.forEach(button => {
   button.addEventListener("click", () => {
      showMobileView(button.dataset.viewTarget);
   });
});

/* =========================================
   12. INIZIALIZZAZIONE DELL'APPLICAZIONE
   ========================================= */

// Apro la schermata Home all'avvio
showMobileView("home");
// Caricamento dei dati dal LocalStorage
loadExpenses();
populateExpenseYearFilter();
renderExpenses();
loadIncomes();
loadBudgets();

// Calcolo del saldo disponibile
updateBalance();

// Impostazioni della data corrente nei moduli
dateInput.value = getTodayDate();
incomeDateInput.value = getTodayDate();

// Imposto il mese corrente come default
budgetMonthInput.value = getTodayDate().slice(0, 7);

// Visualizzo il budget del mese corrente
renderMonthlyBudget();

// Inizializzazione del grafico annuale
refreshAnnualChart();