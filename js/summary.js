
/* =========================================
   1. CALCOLO DEL TOTALE DELLE SPESE FILTRATE
   ========================================= */

function updateTotal() {

    // Recupero le spese corrispondenti ai filtri
    const filtered = getFilteredExpenses();

    // Calcolo il totale in centesimi
    const total = filtered.reduce(
        (sum, exp) => sum + Math.round(exp.amount * 100),
        0
    ) / 100;

    // Aggiorno l'importo nell'HTML
    totalEl.textContent = total.toFixed(2);

    // Creo il titolo del totale
    let label = "Totale";

    // Aggiungo l'anno, se non è selezionato un mese
    if (filterMonth.value === "") {
        const selectedYear =
            filterExpenseYear.value || String(new Date().getFullYear());

        label += ` (${selectedYear})`;
    }

    // Aggiungo la categoria, se selezionata
    if (filterCategory.value !== "all" &&
        filterCategory.value !== "") {

        label += ` (${filterCategory.value})`;
    }

    // Aggiungo il mese, se selezionato
    if (filterMonth.value !== "") {
        label += ` (${filterMonth.value})`;
    }

    // Aggiorno il titolo senza modificare lo span
    totalTitle.firstChild.textContent = `${label}: € `;
}


/* =========================================
   2. CALCOLO DEL SALDO DISPONIBILE
   ========================================= */

function updateBalance() {

    // Calcolo il totale delle entrate in centesimi
    const totalIncomeCents = incomes.reduce(
        (sum, income) => sum + Math.round(income.amount * 100),
        0
    );

    // Calcolo il totale delle uscite in centesimi
    const totalExpensesCents = expenses.reduce(
        (sum, expense) => sum + Math.round(expense.amount * 100),
        0
    );

    // Calcolo il saldo disponibile in centesimi
    const balanceCents = totalIncomeCents - totalExpensesCents;

    // Converto gli importi in euro
    const totalIncome = totalIncomeCents / 100;
    const totalExpenses = totalExpensesCents / 100;
    const balance = balanceCents / 100;

    // Aggiorno il riepilogo finanziario
    totalIncomeEl.textContent = totalIncome.toFixed(2);
    totalExpensesEl.textContent = totalExpenses.toFixed(2);
    balanceEl.textContent = balance.toFixed(2);

    // Rimuovo le eventuali classi precedenti
    balanceEl.classList.remove("positive", "negative");

    // Cambio il colore in base al saldo
    if (balanceCents > 0) {

        balanceEl.classList.add("positive");

    } else if (balanceCents < 0) {

        balanceEl.classList.add("negative");
    }
}

/* =========================================
   3. TOTALE DELLE ENTRATE FILTRATE
   ========================================= */

function updateFilteredIncomeTotal() {

    // Recupero le entrate filtrate
    const filteredIncomes = getFilteredIncomes();

    // Calcolo il totale in centesimi
    const total = filteredIncomes.reduce(
        (sum, income) => sum + Math.round(income.amount * 100),
        0
    ) / 100;

    // Aggiorno l'importo nell'HTML
    filteredIncomeTotalEl.textContent = total.toFixed(2);

    // Recupero i filtri selezionati
    const month = filterIncomeMonth.value;
    const search = searchIncomeInput.value.trim();

    // Imposto il titolo di default
    let label = "Totale entrate";

    // Aggiorno il titolo se è selezionato un mese
    if (month !== "") {
        label += ` (${month})`;
    }

    // Aggiorno il titolo se è presente una ricerca
    if (search !== "") {
        label += ` - ${search}`;
    }

    // Aggiorno il titolo senza modificare lo span
    totalIncomeTitle.firstChild.textContent = `${label}: € `;
}

/* =========================================
   4. RIEPILOGO FINANZIARIO ANNUALE
   ========================================= */

function updateAnnualSummary(year) {

    // Recupero le entrate e le uscite mensili
    const annualData = getAnnualChartData(year);

    // Calcolo il totale delle entrate in centesimi 
    const totalIncomeCents = annualData.incomes.reduce(
        (sum, amount) => sum + Math.round(amount * 100), 0
    );

    // Calcolo il totale delle uscite in centesimi
    const totalExpensesCents = annualData.expenses.reduce(
        (sum, amount) => sum + Math.round(amount * 100), 0
    );

    // Calcolo il saldo annuale
    const balanceCents = totalIncomeCents - totalExpensesCents;

    // Converto gli importi in euro
    const totalIncome = totalIncomeCents / 100;
    const totalExpenses = totalExpensesCents / 100;
    const balance = balanceCents / 100;

    // Aggiorno il riepilogo annuale
    annualIncomeEl.textContent = totalIncome.toFixed(2);
    annualExpensesEl.textContent = totalExpenses.toFixed(2);
    annualBalanceEl.textContent = balance.toFixed(2);

    // Rimuovo le eventuali classi precedenti
    annualBalanceEl.classList.remove("positive", "negative");

    // Imposto il colore del saldo
    if (balance > 0) {
        annualBalanceEl.classList.add("positive");
    } else if (balance < 0) {
        annualBalanceEl.classList.add("negative");
    }
}