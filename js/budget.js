
/* =========================================
   1. IMPOSTAZIONE E MODIFICA DEL BUDGET
   ========================================= */

function setMonthlyBudget() {

    // Recupero il mese e l'importo
    const month = budgetMonthInput.value;
    const amount = Number(budgetAmountInput.value);

    // Controllo il mese
    if (month === "" || !budgetMonthInput.checkValidity()) {
        alert("Seleziona un mese valido");
        return;
    }

    // Controllo l'importo
    if (budgetAmountInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount < 0.01 ||
        !budgetAmountInput.checkValidity()) {

        alert("Inserisci un budget valido, maggiore di 0");
        return;
    }

    // Aggiungo o modifico il budget del mese
    budgets[month] = amount;

    // Salvo i budget nel LocalStorage
    saveBudgets();

    // Aggiorno la visualizzazione
    renderMonthlyBudget();
}


/* =========================================
   2. VISUALIZZAZIONE DEL BUDGET MENSILE
   ========================================= */

function renderMonthlyBudget() {

    // Recupero il mese selezionato
    const month = budgetMonthInput.value;

    // Recupero il budget oppure utilizzo zero
    const budget = budgets[month] || 0;

    // Aggiorno il riepilogo
    monthlyBudgetEl.textContent = budget.toFixed(2);

    // Mostro nel campo il budget già impostato
    if (budget > 0) {
        budgetAmountInput.value = budget;
    } else {
        budgetAmountInput.value = "";
    }

    // Aggiorno le spese del mese selezionato
    updateMonthlyExpenses();
}

/* =========================================
   3. CALCOLO DELLE SPESE MENSILI
   ========================================= */

function getMonthlyExpenses(month) {

    // Filtro le spese appartenenti al mese selezionato
    const monthlyExpenses = expenses.filter(exp =>
        exp.date.startsWith(month)
    );

    // Calcolo il totale delle spese in centesimi
    const total = monthlyExpenses.reduce(
        (sum, exp) => sum + Math.round(exp.amount * 100),
        0
    );

    // Restituisco il totale in euro
    return total / 100;
}

/* =========================================
   4. AGGIORNAMENTO DELLE SPESE MENSILI
   ========================================= */

function updateMonthlyExpenses() {

    // Recupero il mese selezionato
    const month = budgetMonthInput.value;

    // Se non è selezionato un mese, mostro zero
    if (month === "") {
        monthlyExpensesEl.textContent = "0.00";
        updateRemainingBudget();
        updateBudgetProgress();
        return;
    }

    // Calcolo le spese del mese
    const total = getMonthlyExpenses(month);

    // Aggiorno il riepilogo del budget
    monthlyExpensesEl.textContent = total.toFixed(2);

    // Aggiorno il budget residuo
    updateRemainingBudget();

    // Aggiorno la bara di avanzamento e gli avvisi
    updateBudgetProgress();
}

/* =========================================
   5. CALCOLO DEL BUDGET RESIDUO
   ========================================= */

function updateRemainingBudget() {

    // Recupero il mese selezionato
    const month = budgetMonthInput.value;

    // Recupero il budget selezionato
    const budget = budgets[month] || 0;

    // Se non è stato impostato un budget
    if (budget === 0) {
        remainingBudgetEl.textContent = "—";
        remainingBudgetEl.classList.remove("positive", "negative");
        return;
    }

    // Recupero il totale delle spese mensili
    const monthlyExpenses = getMonthlyExpenses(month);

    // Converto gli importi in centesimi
    const budgetCents = Math.round(budget * 100);
    const expensesCents = Math.round(monthlyExpenses * 100);

    // Calcolo il budget residuo
    const remaining = (budgetCents - expensesCents) / 100;

    // Aggiorno il valore nell'HTML
    remainingBudgetEl.textContent = remaining.toFixed(2);

    // Rimuovo le eventuali classi precedenti
    remainingBudgetEl.classList.remove("positive", "negative");

    // Cambio il colore in base al budget residuo
    if(remaining > 0) {
        remainingBudgetEl.classList.add("positive");
    } else if (remaining < 0) {
        remainingBudgetEl.classList.add("negative");
    }
}

/* =========================================
   6. BARRA DI AVANZAMENTO E AVVISI
   ========================================= */

function updateBudgetProgress() {

    // Recupero il mese selezionato
    const month = budgetMonthInput.value;

    // Recupero il budget impostato
    const budget = budgets[month] || 0;

    // Ripristino lo stato precedente degli avvisi
    budgetWarningEl.textContent = "";
    budgetWarningEl.style.color = "";

    // Se non è stato impostato un budget
    if(budget === 0) {

        budgetProgressBar.style.width = "0%";
        budgetProgressBar.style.backgroundColor = "#777777";

        budgetPercentageEl.textContent = "-";
        budgetWarningEl.textContent = "Nessun budget impostato";

        return;
    }

    // Recupero le spese mensili
    const monthlyExpenses = getMonthlyExpenses(month);

    // Converto gli importi in centesimi
    const budgetCents = Math.round(budget * 100);
    const expensesCents = Math.round(monthlyExpenses * 100);

    // Calcolo la percentuale di utlizzo
    const percentage = (expensesCents / budgetCents) * 100;

    // Impedisco alla barra di superare il 100%
    const progressWidth = Math.min(percentage, 100);

    // Aggiorno la larghezza della barra
     budgetProgressBar.style.width = `${progressWidth}%`;

    // Mostro la percentuale effettiva
    budgetPercentageEl.textContent =
        `${percentage.toFixed(1)}% del budget utilizzato`;

    // Controllo lo stato del budget
    if(expensesCents > budgetCents) {

        budgetProgressBar.style.backgroundColor = "#ef5350";
        budgetWarningEl.style.color = "#ef5350";
        budgetWarningEl.textContent = "⚠️ Budget mensile superato!";
        
    } else if (expensesCents === budgetCents) {

        budgetProgressBar.style.backgroundColor = "#ef5350";
        budgetWarningEl.style.color = "#ef5350";
        budgetWarningEl.textContent = "⚠️ Budget mensile esaurito!";

    } else if(percentage >= 80) {

        budgetProgressBar.style.backgroundColor = "#ffb74d";
        budgetWarningEl.style.color = "#ffb74d";
        budgetWarningEl.textContent =
            "⚠️ Attenzione: budget quasi esaurito!";

    } else {
        budgetProgressBar.style.backgroundColor = "#4caf50";

    }

}