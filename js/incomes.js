
/* =========================================
   1. AGGIUNTA E MODIFICA DELLE ENTRATE
   ========================================= */

function addIncome() {

    const description = incomeDescriptionInput.value.trim();
    const amount = Number(incomeAmountInput.value);
    let date = incomeDateInput.value;

    // Controllo descrizione
    if (description === "") {
        alert("Inserisci una descrizione");
        return;
    }

    // Controllo importo
    if (incomeAmountInput.value.trim() === "" ||
        !Number.isFinite(amount) ||
        amount < 0.01 ||
        !incomeAmountInput.checkValidity()) {

        alert("Inserisci un importo valido, maggiore di 0, con massimo due decimali");
        return;
    }

    // Se non viene scelta una data, uso quella corrente
    if (date === "") {
        date = getTodayDate();
    }

    // Controllo se sto modificando o aggiungendo
    if (editingIncomeId !== null) {

        const income = incomes.find(
            income => income.id === editingIncomeId
        );

        // Controllo che l'entrata esista ancora
        if (!income) {
            alert("L'entrata non esiste più");
            resetIncomeForm();
            return;
        }

        // Aggiorno l'entrata esistente
        income.description = description;
        income.amount = amount;
        income.date = date;

    } else {

        // Creo una nuova entrata
        const income = {
            id: Date.now(),
            description: description,
            amount: amount,
            date: date
        };

        // Aggiungo l'entrata all'array
        incomes.push(income);
    }

    // Salvo e aggiorno l'interfaccia
    saveIncomes();
    renderIncomes();
    updateBalance();
    refreshAnnualChart();

    // Ripristino il modulo
    resetIncomeForm();
}


/* =========================================
   2. VISUALIZZAZIONE DELLE ENTRATE
   ========================================= */

function renderIncomes() {

    // Svuoto la lista
    incomeList.innerHTML = "";

    // Recupero le entrate filtrate
    const filteredIncomes = getFilteredIncomes();

    // Scorro le entrate filtrate
    filteredIncomes.forEach(income => {

        const li = document.createElement("li");

        // Descrizione dell'entrata
        const info = document.createElement("span");
        info.textContent = income.description;

        // Aggiungo la data su una nuova riga
        info.appendChild(document.createElement("br"));

        info.appendChild(
            document.createTextNode(`📅 ${income.date}`)
        );

        // Contenitore dell'importo e dei pulsanti
        const actions = document.createElement("div");

        // Importo dell'entrata
        const amount = document.createElement("strong");
        amount.textContent = `+ €${income.amount.toFixed(2)}`;

        // Pulsante modifica
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "✏️";
        editButton.setAttribute("aria-label", "Modifica entrata");

        editButton.addEventListener("click", () => {
            editIncome(income.id);
        });

        // Pulsante eliminazione
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "🗑️";
        deleteButton.setAttribute("aria-label", "Elimina entrata");

        deleteButton.addEventListener("click", () => {
            deleteIncome(income.id);
        });

        // Inserisco gli elementi nel contenitore
        actions.appendChild(amount);
        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        // Costruisco la singola voce della lista
        li.appendChild(info);
        li.appendChild(actions);

        // Aggiungo l'entrata alla lista HTML
        incomeList.appendChild(li);
    });

    // Messaggio in assenza di risultati
    if (filteredIncomes.length === 0) {

        const li = document.createElement("li");
        li.textContent = "Nessuna entrata trovata";

        incomeList.appendChild(li);
    }

    // Aggiorno il totale delle entrate filtrate
    updateFilteredIncomeTotal();
}

/* =========================================
   3. ELIMINAZIONE DELLE ENTRATE
   ========================================= */

function deleteIncome(id) {

    const confirmed = confirm(
        "Sei sicuro di voler eliminare questa entrata?"
    );

    if (!confirmed) return;

    // Elimino l'entrata selezionata
    incomes = incomes.filter(income => income.id !== id);

    // Se stavo modificando l'entrata eliminata,
    // ripristino il modulo
    if (editingIncomeId === id) {
        resetIncomeForm();
    }

    // Salvo e aggiorno l'interfaccia
    saveIncomes();
    renderIncomes();
    updateBalance();
    refreshAnnualChart();
}


/* =========================================
   4. PREPARAZIONE DELLA MODIFICA
   ========================================= */

function editIncome(id) {

    // Cerco l'entrata tramite ID
    const income = incomes.find(income => income.id === id);

    if (!income) return;

    // Compilo il modulo con i dati esistenti
    incomeDescriptionInput.value = income.description;
    incomeAmountInput.value = income.amount;
    incomeDateInput.value = income.date;

    // Memorizzo l'ID dell'entrata
    editingIncomeId = id;

    // Aggiorno il testo del pulsante
    addIncomeButton.textContent = "Salva Modifica";
}


/* =========================================
   5. RIPRISTINO DEL MODULO ENTRATE
   ========================================= */

function resetIncomeForm() {

    // Pulisco i campi del modulo
    incomeDescriptionInput.value = "";
    incomeAmountInput.value = "";
    incomeDateInput.value = getTodayDate();

    // Termino la modalità modifica
    editingIncomeId = null;

    // Ripristino il testo del pulsante
    addIncomeButton.textContent = "Aggiungi Entrata";
}


/* =========================================
   6. FILTRAGGIO DELLE ENTRATE
   ========================================= */

function getFilteredIncomes() {

    // Recupero il mese selezionato
    const month = filterIncomeMonth.value;

    // Recupero il testo della ricerca
    const search = searchIncomeInput.value.trim().toLowerCase();

    // Filtro le entrate
    return incomes.filter(income => {

        // Filtro per mese
        const matchMonth =
            month === "" ||
            income.date.startsWith(month);

        // Filtro per descrizione
        const matchDescription =
            income.description.toLowerCase().includes(search);

        // Entrambe le condizioni devono essere soddisfatte
        return matchMonth && matchDescription;
    });
}

/* =========================================
   7. RESET DEI FILTRI DELLE ENTRATE
   ========================================= */

function resetIncomeFilters() {

    // Ripristino il filtro per mese
    filterIncomeMonth.value = "";

    // Svuoto il campo di ricerca
    searchIncomeInput.value = "";

    // Aggiorno lo storica delle entrate
    renderIncomes();
}