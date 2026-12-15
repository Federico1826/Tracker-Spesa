/* =========================================
   1. GRAFICO A TORTA DELLE SPESE
   ========================================= */

// Recupero i dati per il grafico
function getChartData() {

    // Recupero le spese corrispondenti ai filtri
    const filteredExpenses = getFilteredExpenses();

    const totals = {};

    // Raggruppo le spese per categoria
    filteredExpenses.forEach(exp => {
        totals[exp.category] =
            (totals[exp.category] || 0) + exp.amount;
    });

    return totals;
}


// Visualizzazione del grafico a torta
function renderChart() {

    const dataByCategory = getChartData();

    const labels = Object.keys(dataByCategory);
    const data = Object.values(dataByCategory);

    // Distruggo il grafico precedente
    if (expenseChart) {
        expenseChart.destroy();
        expenseChart = null;
    }

    // Se non ci sono dati, non creo il grafico
    if (labels.length === 0) {
        return;
    }

    // Creo il nuovo grafico
    expenseChart = new Chart(chartCanvas, {

        type: "pie",

        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    "#ff6384",
                    "#36a2eb",
                    "#ffce56",
                    "#4bc0c0",
                    "#9966ff",
                    "#ff8c42",
                    "#c62828",
                    "#8bc34a",
                    "#e91e63",
                    "#795548",
                    "#29b6f6",
                    "#ab47bc"
                ]
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                }
            }
        }
    });
}


/* =========================================
   2. GRAFICO COMPARATIVO ENTRATE E USCITE
   ========================================= */

function getAnnualChartData(year) {

    // Creo due array di 12 elementi, uno per ogni mese
    const monthlyIncomes = Array(12).fill(0);
    const monthlyExpenses = Array(12).fill(0);

    // Calcolo le entrate per ciascun mese
    incomes.forEach(income => {

        if (income.date.startsWith(`${year}-`)) {

            // Recupero l'indice del mese
            const monthIndex = Number(income.date.slice(5, 7)) - 1;

            // Sommo l'importo in centesimi
            monthlyIncomes[monthIndex] +=
                Math.round(income.amount * 100);
        }
    });

    // Calcolo le spese per ciascun mese
    expenses.forEach(expense => {

        if (expense.date.startsWith(`${year}-`)) {

            // Recupero l'indice del mese
            const monthIndex = Number(expense.date.slice(5, 7)) - 1;

            // Sommo l'importo in centesimi
            monthlyExpenses[monthIndex] +=
                Math.round(expense.amount * 100);
        }
    });

    // Restituisco i dati convertiti in euro
    return {
        incomes: monthlyIncomes.map(amount => amount / 100),
        expenses: monthlyExpenses.map(amount => amount / 100)
    };
}


/* =========================================
   3. VISUALIZZAZIONE DEL GRAFICO COMPARATIVO
   ========================================= */

function renderAnnualChart(year) {

    // Recupero le entrate e le uscite mensili
    const annualData = getAnnualChartData(year);

    // Definisco le etichette dei mesi
    const months = [
        "Gen", "Feb", "Mar", "Apr",
        "Mag", "Giu", "Lug", "Ago",
        "Set", "Ott", "Nov", "Dic"
    ];

    // Distruggo il grafico precedente
    if (annualChart) {
        annualChart.destroy();
        annualChart = null;
    }

    // Creo il grafico a barre
    annualChart = new Chart(annualChartCanvas, {

        type: "bar",

        data: {
            labels: months,

            datasets: [
                {
                    label: "Entrate",
                    data: annualData.incomes,
                    backgroundColor: "#4caf50",
                    borderRadius: 4
                },
                {
                    label: "Uscite",
                    data: annualData.expenses,
                    backgroundColor: "#ef5350",
                    borderRadius: 4
                }
            ]
        },

        options: {

            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.5,

            plugins: {
                legend: {
                    labels: {
                        color: "#ffffff"
                    }
                }
            },

            scales: {

                x: {
                    ticks: {
                        color: "#ffffff",
                        autoSkip: false,
                        maxRotation: 45,
                        minRotation: 45
                    },
                    grid: {
                        display: false
                    }
                },

                y: {
                    beginAtZero: true,

                    ticks: {
                        color: "#ffffff",
                        callback: function (value) {
                            return "€ " + value;
                        }
                    },

                    grid: {
                        color: "#555555"
                    }
                }
            }
        }
    });

    // Aggiorno il riepilogo finanziario annuale
    updateAnnualSummary(year);
}

/* =========================================
   4. RECUPERO DEGLI ANNI DISPONIBILI
   ========================================= */

function getAvailableYears() {

    // Recupero l'anno corrente
    const currentYear = new Date().getFullYear();

    // Creo un insieme contenente l'anno corrente
    const years = new Set([currentYear]);

    // Recupero gli anni dalle entrate
    incomes.forEach(income => {
        years.add(Number(income.date.slice(0, 4)));
    });

    // Recupero gli anni dalle spese
    expenses.forEach(expense => {
        years.add(Number(expense.date.slice(0, 4)));
    });

    // Converto l'insieme in un array
    // e ordino gli anni dal più recente
    return Array.from(years).sort((a, b) => b - a);
}
/* =========================================
   5. POPOLAMENTO DEL FILTRO PER ANNO
   ========================================= */

function populateYearFilter() {

    // Memorizzo l'anno precedentemente selezionato
    const selectedYear = Number(filterYear.value);

    // Recupero l'anno corrente
    const currentYear = new Date().getFullYear();

    // Recupero gli anni disponibili
    const years = getAvailableYears();

    // Svuoto il selettore
    filterYear.innerHTML = "";

    // Creo un'opzione per ogni anno
    years.forEach(year => {

        const option = document.createElement("option");

        option.value = year;
        option.textContent = year;

        filterYear.appendChild(option);
    });

    // Mantengo l'anno selezionato, se ancora disponibile
    if (years.includes(selectedYear)) {
        filterYear.value = selectedYear;
    } else {
        filterYear.value = currentYear;
    }
}

/* =========================================
   6. AGGIORNAMENTO DEL GRAFICO ANNUALE
   ========================================= */

function refreshAnnualChart() {

    // Aggiorno gli anni disponibili
    populateYearFilter();

    // Recupero l'anno selezionato
    const year = Number(filterYear.value);

    // Aggiorno il grafico e il riepilogo annuale
    renderAnnualChart(year);
}
