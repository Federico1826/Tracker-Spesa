
/* =========================================
   1. SALVATAGGIO DELLE SPESE
   ========================================= */

function saveExpenses() {

    // Converto l'array in JSON e lo salvo
    localStorage.setItem("expenses", JSON.stringify(expenses));
}


/* =========================================
   2. CARICAMENTO DELLE SPESE
   ========================================= */

function loadExpenses() {

    // Recupero le spese dal LocalStorage
    const data = localStorage.getItem("expenses");

    // Se esistono dati salvati, li converto in un array
    if (data) {
        expenses = JSON.parse(data);
    }

    // Aggiorno la visualizzazione delle spese
    renderExpenses();
}


/* =========================================
   3. SALVATAGGIO DELLE ENTRATE
   ========================================= */

function saveIncomes() {

    // Converto l'array in JSON e lo salvo
    localStorage.setItem("incomes", JSON.stringify(incomes));
}


/* =========================================
   4. CARICAMENTO DELLE ENTRATE
   ========================================= */

function loadIncomes() {

    // Recupero le entrate dal LocalStorage
    const data = localStorage.getItem("incomes");

    // Se esistono dati salvati, li converto in un array
    if (data) {
        incomes = JSON.parse(data);
    }

    // Aggiorno la visualizzazione delle entrate
    renderIncomes();
}
/* =========================================
   5. SALVATAGGIO DEI BUDGET MENSILI
   ========================================= */

   function saveBudgets() {

    // Converto l'oggetto in JSON e lo salvo
    localStorage.setItem("budgets", JSON.stringify(budgets));
   }

/* =========================================
   6. CARICAMENTO DEI BUDGET MENSILI
   ========================================= */

   function loadBudgets() {
    
    // Recupero i budget dal Local Storage
    const data = localStorage.getItem("budgets");

    // Se esitono dati salvati, li converto in un oggetto
    if(data) {
        budgets = JSON.parse(data);
    }
   }