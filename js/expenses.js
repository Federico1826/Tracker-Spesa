
/* =========================================
   1. AGGIUNTA E MODIFICA DELLE SPESE
   ========================================= */

function addExpense() {

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categorySelect.value;
    let date = dateInput.value;

    // Controllo descrizione
    if (description === "") {
        alert("Inserisci una descrizione");
        return;
    }

    // Controllo importo
    if (amountInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount < 0.01 ||
        !amountInput.checkValidity()) {

        alert("Inserisci un importo valido, maggiore di 0, con massimo due decimali");
        return;
    }

    // Controllo categoria
    if (!category) {
        alert("Seleziona una categoria");
        return;
    }

    // Se non viene scelta una data, uso quella corrente
    if (date === "") {
        date = getTodayDate();
    }

    // Controllo se sto modificando o aggiungendo
    if (editingId !== null) {

        const expense = expenses.find(
            exp => exp.id === editingId
        );

        // Controllo che la spesa esista ancora
        if (!expense) {
            alert("La spesa non esiste più");
            resetExpenseForm();
            return;
        }

        // Aggiorno la spesa esistente
        expense.description = description;
        expense.amount = amount;
        expense.category = category;
        expense.date = date;

    } else {

        // Creo una nuova spesa
        const expense = {
            id: Date.now(),
            description: description,
            amount: amount,
            category: category,
            date: date
        };

        // Aggiungo la spesa all'array
        expenses.push(expense);
    }

    // Salvo e aggiorno l'interfaccia
    saveExpenses();
    filterMonth.value = "";
    populateExpenseYearFilter();
    filterExpenseYear.value = date.slice(0, 4);
    renderExpenses();
    updateBalance();
    updateMonthlyExpenses();
    refreshAnnualChart();

    // Ripristino il modulo
    resetExpenseForm();
}


/* =========================================
   2. VISUALIZZAZIONE DELLE SPESE
   ========================================= */

function renderExpenses() {

    // Svuoto la lista
    expenseList.innerHTML = "";

    // Recupero le spese filtrate
    const filteredExpenses = getFilteredExpenses();

    filteredExpenses.forEach(exp => {

        const li = document.createElement("li");

        // Descrizione e categoria
        const info = document.createElement("span");
        info.textContent = `${exp.description} (${exp.category})`;

        // Aggiungo la data su una nuova riga
        info.appendChild(document.createElement("br"));

        info.appendChild(
            document.createTextNode(`📅 ${exp.date}`)
        );

        // Contenitore dell'importo e dei pulsanti
        const actions = document.createElement("div");

        // Importo della spesa
        const amount = document.createElement("strong");
        amount.textContent = `€ ${exp.amount.toFixed(2)}`;

        // Pulsante modifica
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "✏️";
        editButton.setAttribute("aria-label", "Modifica spesa");

        editButton.addEventListener("click", () => {
            editExpense(exp.id);
        });

        // Pulsante eliminazione
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "🗑️";
        deleteButton.setAttribute("aria-label", "Elimina spesa");

        deleteButton.addEventListener("click", () => {
            deleteExpense(exp.id);
        });

        // Inserisco gli elementi nel contenitore
        actions.appendChild(amount);
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        // Costruisco la singola voce della lista
        li.appendChild(info);
        li.appendChild(actions);

        expenseList.appendChild(li);
    });

    // Aggiorno il totale filtrato e il grafico
    updateTotal();
    renderChart();
}


/* =========================================
   3. ELIMINAZIONE DELLE SPESE
   ========================================= */

function deleteExpense(id) {

    const confirmed = confirm(
        "Sei sicuro di voler eliminare questa spesa?"
    );

    if (!confirmed) return;

    // Elimino la spesa selezionata
    expenses = expenses.filter(exp => exp.id !== id);

    // Se stavo modificando la spesa eliminata,
    // ripristino il modulo
    if (editingId === id) {
        resetExpenseForm();
    }

    // Salvo e aggiorno l'interfaccia
    saveExpenses();
    if (
        filterMonth.value !== "" &&
        !expenses.some(exp => exp.date.startsWith(filterMonth.value))
    ) {
        filterMonth.value = "";
    }

    populateExpenseYearFilter();
    renderExpenses();
    updateBalance();
    updateMonthlyExpenses();
    refreshAnnualChart();
}


/* =========================================
   4. PREPARAZIONE DELLA MODIFICA
   ========================================= */

function editExpense(id) {

    // Cerco la spesa tramite ID
    const expense = expenses.find(exp => exp.id === id);

    if (!expense) return;

    // Compilo il modulo con i dati esistenti
    descriptionInput.value = expense.description;
    amountInput.value = expense.amount;
    categorySelect.value = expense.category;
    dateInput.value = expense.date;

    // Memorizzo l'ID della spesa
    editingId = id;

    // Aggiorno il testo del pulsante
    addBtn.textContent = "Salva Modifica";
}


/* =========================================
   5. RIPRISTINO DEL MODULO SPESE
   ========================================= */

function resetExpenseForm() {

    descriptionInput.value = "";
    amountInput.value = "";
    dateInput.value = getTodayDate();

    // Termino la modalità modifica
    editingId = null;

    // Ripristino il testo del pulsante
    addBtn.textContent = "Aggiungi Spesa";
}

/* =========================================
   6. FILTRAGGIO ANNO
   ========================================= */
function populateExpenseYearFilter() {
    const currentYear = new Date().getFullYear();
    const previousYear = Number(filterExpenseYear.value);
    const monthYear = filterMonth.value
        ? Number(filterMonth.value.slice(0, 4))
        : null;

    const years = new Set([currentYear]);

    expenses.forEach(expense => {
        years.add(Number(expense.date.slice(0, 4)));
    });

    if (monthYear !== null) {
        years.add(monthYear);
    }

    filterExpenseYear.innerHTML = "";

    Array.from(years)
        .sort((a, b) => b - a)
        .forEach(year => {
            const option = document.createElement("option");
            option.value = String(year);
            option.textContent = String(year);
            filterExpenseYear.appendChild(option);
        });

    const yearToSelect = monthYear ?? previousYear;

    filterExpenseYear.value = String(
        years.has(yearToSelect) ? yearToSelect : currentYear
    );
}


/* =========================================
   7. FILTRAGGIO DELLE SPESE
   ========================================= */

function getFilteredExpenses() {
    const category = filterCategory.value;
    const month = filterMonth.value;
    const selectedYear =
        filterExpenseYear.value || String(new Date().getFullYear());

    return expenses.filter(exp => {
        const matchCategory =
            category === "all" ||
            category === "" ||
            exp.category === category;

        const matchYear = exp.date.startsWith(`${selectedYear}-`);

        const matchMonth =
            month === "" ||
            exp.date.startsWith(month);

        return matchCategory && matchYear && matchMonth;
    });
}


/* =========================================
   8. RESET DEI FILTRI
   ========================================= */

function resetFilters() {

    // Mostro tutte le categorie
    filterCategory.value = "all";

    // Rimuovo il filtro mensile
    filterMonth.value = "";

    filterExpenseYear.value = String(new Date().getFullYear());
    populateExpenseYearFilter();

    // Aggiorno la visualizzazione
    renderExpenses();
}
