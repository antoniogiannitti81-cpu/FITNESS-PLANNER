// script.js

// --- Variabili Globali ---
const messageBox = document.getElementById('message-box');
const MAX_LOAD_BOXES = 5; // AUMENTATO DA 4 A 5 COME RICHIESTO

// Constants for Nutrition Table
const DAYS_OF_WEEK = ['LUNEDÌ', 'MARTEDÌ', 'MERCOLEDÌ', 'GIOVEDÌ', 'VENERDÌ', 'SABATO', 'DOMENICA'];
const MEALS = ['COLAZIONE', 'SPUNTINO MATTINA', 'PRANZO', 'SPUNTINO POMERIGGIO', 'CENA'];


// --- Funzioni di Utilità ---
function showMessage(message, type) {
    messageBox.textContent = message.toUpperCase(); // MAIUSCOLO
    messageBox.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700');

    if (type === 'error') {
        messageBox.classList.add('bg-red-100', 'text-red-700');
    } else if (type === 'success') {
        messageBox.classList.add('bg-green-100', 'text-green-700');
    }

    setTimeout(() => {
        messageBox.classList.add('hidden');
    }, 5000);
}

// ==========================================================
// NUOVA LOGICA: PULIZIA DELLE SEZIONI VUOTE (AGGIORNATA)
// ==========================================================

/**
 * Controlla e chiude forzatamente le sezioni vuote (Riscaldamento, Defaticamento, Note, Alimentazione, Selezione Giorno)
 * e nasconde i titoli H3 associati.
 * @param {string} excludeContainerId - ID della sezione da escludere dalla pulizia (quella che sta per essere aperta).
 */
function cleanupEmptySections(excludeContainerId = null) {
    // 1. Check Riscaldamento
    const warmupContainer = document.getElementById('warmup-exercises-container');
    const warmupButton = document.getElementById('add-warmup-button');
    const warmupTitle = document.getElementById('warmup-title');

    if (warmupContainer.children.length > 0) {
        const row = warmupContainer.children[0];
        const nameInput = row.querySelector('[data-field="name"]')?.value?.trim() || ''; // Accesso sicuro

        if (warmupContainer.children.length === 1 && nameInput === '' && excludeContainerId !== 'warmup-exercises-container') {
            warmupContainer.innerHTML = '';
            warmupTitle.classList.add('hidden'); // Nasconde il titolo
            // Reset button state on cleanup
            if (warmupButton) {
                warmupButton.textContent = '+ RISCALDAMENTO';
                warmupButton.classList.remove('bg-gray-500', 'button-active-text'); // Rimozione classi attive
                warmupButton.classList.add('bg-yellow-500');
            }
        }
    }
    // Se il contenitore è vuoto e non è la sezione da escludere, assicurati che il pulsante sia resettato.
    if (warmupContainer.children.length === 0 && excludeContainerId !== 'warmup-exercises-container' && warmupButton) {
        warmupTitle.classList.add('hidden'); // Nasconde il titolo
        warmupButton.textContent = '+ RISCALDAMENTO';
        warmupButton.classList.remove('bg-gray-500', 'button-active-text'); // Rimozione classi attive
        warmupButton.classList.add('bg-yellow-500');
    }

    // 2. Check Defaticamento
    const cooldownContainer = document.getElementById('cooldown-exercises-container');
    const cooldownButton = document.getElementById('add-cooldown-button');
    const cooldownTitle = document.getElementById('cooldown-title');

    if (cooldownContainer.children.length > 0) {
        const row = cooldownContainer.children[0];
        const nameInput = row.querySelector('[data-field="name"]')?.value?.trim() || '';

        if (cooldownContainer.children.length === 1 && nameInput === '' && excludeContainerId !== 'cooldown-exercises-container') {
            cooldownContainer.innerHTML = '';
            cooldownTitle.classList.add('hidden'); // Nasconde il titolo
            // Reset button state on cleanup
            if (cooldownButton) {
                cooldownButton.textContent = '+ DEFATICAMENTO';
                cooldownButton.classList.remove('bg-gray-500', 'button-active-text'); // Rimozione classi attive
                cooldownButton.classList.add('bg-cyan-600');
            }
        }
    }
    // Se il contenitore è vuoto e non è la sezione da escludere, assicurati che il pulsante sia resettato.
    if (cooldownContainer.children.length === 0 && excludeContainerId !== 'cooldown-exercises-container' && cooldownButton) {
        cooldownTitle.classList.add('hidden'); // Nasconde il titolo
        cooldownButton.textContent = '+ DEFATICAMENTO';
        cooldownButton.classList.remove('bg-gray-500', 'button-active-text'); // Rimozione classi attive
        cooldownButton.classList.add('bg-cyan-600');
    }


    // 3. Check Note
    const notesWrapper = document.getElementById('notes-container-wrapper');
    const notesInput = document.getElementById('workout-notes');
    const notesButton = document.getElementById('add-notes-button');
    const notesTitle = document.getElementById('notes-title');

    if (!notesWrapper.classList.contains('hidden') && notesInput.value.trim() === '' && excludeContainerId !== 'notes-container-wrapper') {
        notesWrapper.classList.add('hidden');
        notesTitle.classList.add('hidden'); // Nasconde il titolo
        notesButton.textContent = '+ AGGIUNGI NOTE';
        notesButton.classList.remove('bg-gray-500', 'button-active-text'); // Rimozione classi attive
        notesButton.classList.add('bg-purple-600');
    }

    // 4. Check Alimentazione (NUOVO BLOCCO)
    const nutritionWrapper = document.getElementById('nutrition-container-wrapper');
    const nutritionButton = document.getElementById('add-nutrition-button');
    const nutritionTitle = document.getElementById('nutrition-title');

    // Per il nuovo campo tabella, consideriamo la sezione vuota se non ci sono dati in nessun input
    const nutritionTable = document.getElementById('nutrition-input-table');
    let tableHasData = false;
    if (nutritionTable) {
        const inputs = nutritionTable.querySelectorAll('input[type="text"]');
        inputs.forEach(input => {
            if (input.value.trim() !== '') {
                tableHasData = true;
            }
        });
    }

    if (!nutritionWrapper.classList.contains('hidden') && !tableHasData && excludeContainerId !== 'nutrition-container-wrapper') {
        nutritionWrapper.classList.add('hidden');
        nutritionTitle.classList.add('hidden'); // Nasconde il titolo
        nutritionButton.textContent = '+ ALIMENTAZIONE';
        nutritionButton.classList.remove('bg-gray-500', 'button-active-text'); // Rimozione classi attive
        nutritionButton.classList.add('bg-orange-600');
    }


    // 5. Check Day Selector (se aperto)
    const dayOptions = document.getElementById('day-selection-options');
    const daySelectorButton = document.getElementById('toggle-day-selector');
    const daySelectorTitle = document.getElementById('day-selector-title'); // Nuovo elemento

    if (!dayOptions.classList.contains('hidden') && excludeContainerId !== 'day-selector') {
        // Chiude forzatamente il selettore se aperto
        dayOptions.classList.add('hidden');
        daySelectorTitle.classList.add('hidden'); // Nasconde il titolo
        daySelectorButton.textContent = '+ PIANIFICAZIONE GIORNO';
        daySelectorButton.classList.remove('bg-gray-500', 'button-active-text'); // Rimozione classi attive
        daySelectorButton.classList.add('bg-lime-500');
    }

    // 6. Check Main Exercises (CREA SCHEDA)
    const mainContainer = document.getElementById('exercises-container');
    const mainTitle = document.getElementById('main-exercises-title');
    const initialButton = document.getElementById('initial-add-button');
    const generalAddButton = document.getElementById('general-add-exercise-button');

    // Solo se non ci sono header giorno e ci sono elementi (è stata aperta dalla tasto "CREA SCHEDA")
    if (!mainContainer.classList.contains('hidden') && !mainContainer.querySelector('.day-header') && excludeContainerId !== 'exercises-container') {
        const rows = mainContainer.querySelectorAll('.exercise-row');

        // Se c'è esattamente una riga (l'unica riga aggiunta dal tasto "CREA SCHEDA")
        if (rows.length === 1) {
            const nameInput = rows[0].querySelector('[data-field="name"]')?.value?.trim() || ''; // Accesso sicuro

            // Se la riga è vuota, ripristina lo stato iniziale
            if (nameInput === '') {
                mainContainer.innerHTML = '';
                mainContainer.classList.add('hidden');
                mainTitle.classList.add('hidden');
                initialButton.classList.remove('hidden');
                if (generalAddButton) generalAddButton.remove();

                // Reset button state (The core fix for the toggle logic)
                initialButton.textContent = '+ CREA SCHEDA';
                initialButton.classList.remove('bg-gray-500', 'button-active-text'); // Rimozione classi attive
                initialButton.classList.add('bg-green-500');
            }
        }
    } else if (mainContainer.classList.contains('hidden') && excludeContainerId === 'exercises-container') {
         // Se stiamo per aprire la sezione principale, assicuriamoci che sia pulita prima di agire
         mainContainer.innerHTML = '';
         initialButton.classList.remove('hidden'); // Assicuriamo che il pulsante sia visibile per la logica successiva
    }
}

// ==========================================================
// HANDLERS DEI 6 TASTI PRINCIPALI (con toggle)
// ==========================================================

window.toggleWarmup = function() {
    const container = document.getElementById('warmup-exercises-container');
    const button = document.getElementById('add-warmup-button');
    const title = document.getElementById('warmup-title');
    const isVisible = container.children.length > 0;

    // 1. Se visibile (o attivo), chiudilo
    if (isVisible) {
        container.innerHTML = '';
        title.classList.add('hidden');
        button.textContent = '+ RISCALDAMENTO';
        button.classList.remove('bg-gray-500');
        button.classList.add('bg-yellow-500');
        return;
    }

    // 2. Se nascosto, pulisci altre sezioni e aprilo
    cleanupEmptySections('warmup-exercises-container');

    if (container.children.length === 0) {
        title.classList.remove('hidden');
        window.addExerciseRow('warmup');
        button.textContent = '— CHIUDI RISCALDAMENTO';
        button.classList.remove('bg-yellow-500');
        button.classList.add('bg-gray-500');
    }
}

window.toggleCooldown = function() {
    const container = document.getElementById('cooldown-exercises-container');
    const button = document.getElementById('add-cooldown-button');
    const title = document.getElementById('cooldown-title');
    const isVisible = container.children.length > 0;

    // 1. Se visibile (o attivo), chiudilo
    if (isVisible) {
        container.innerHTML = '';
        title.classList.add('hidden');
        button.textContent = '+ DEFATICAMENTO';
        button.classList.remove('bg-gray-500');
        button.classList.add('bg-cyan-600');
        return;
    }

    // 2. Se nascosto, pulisci altre sezioni e aprilo
    cleanupEmptySections('cooldown-exercises-container');

    if (container.children.length === 0) {
        title.classList.remove('hidden');
        window.addExerciseRow('cooldown');
        button.textContent = '— CHIUDI DEFATICAMENTO';
        button.classList.remove('bg-cyan-600');
        button.classList.add('bg-gray-500');
    }
}

window.toggleMainExercises = function() {
    const mainContainer = document.getElementById('exercises-container');
    const mainTitle = document.getElementById('main-exercises-title');
    const button = document.getElementById('initial-add-button');
    const isVisible = !mainContainer.classList.contains('hidden');

    // 1. CLOSING (User clicks "— CHIUDI SCHEDA PRINCIPALE")
    if (isVisible) {
        // Se la modalità corrente è la Pianificazione Giorno, non permettiamo il toggle diretto,
        // forzando l'utente a rimuovere i giorni per pulire la sezione.
        if (mainContainer.querySelector('.day-header')) {
            showMessage("RIMUOVI PRIMO TUTTI I BLOCCHI GIORNO PER CHIUDERE LA PIANIFICAZIONE DETTAGLIATA.", 'error');
            return;
        }

        // Simple visibility toggle and cleanup
        mainContainer.innerHTML = '';
        mainContainer.classList.add('hidden');
        mainTitle.classList.add('hidden');

        // Reset button state
        button.textContent = '+ CREA SCHEDA';
        button.classList.remove('bg-gray-500');
        button.classList.add('bg-green-500');
        return;
    }

    // 2. OPENING (User clicks "+ CREA SCHEDA")

    // Cleanup other sections first
    cleanupEmptySections('exercises-container');

    // OPEN: Show container and title
    mainTitle.classList.remove('hidden');
    mainContainer.classList.remove('hidden');

    // OPEN: Add the first exercise if empty
    if (mainContainer.children.length === 0) {
        window.addExerciseRow('main');
        updateGeneralControlsPlacement();
    }

    // Set button state to "CHIUDI"
    button.textContent = '— CHIUDI SCHEDA PRINCIPALE';
    button.classList.remove('bg-green-500');
    button.classList.add('bg-gray-500');
}

window.handleNotesToggle = function() {
    cleanupEmptySections('notes-container-wrapper');
    window.toggleNotes();
}

window.handleNutritionToggle = function() { // NUOVA FUNZIONE HANDLER ALIMENTAZIONE
    cleanupEmptySections('nutrition-container-wrapper');
    window.toggleNutrition();
}

window.handleDaySelectorToggle = function() {
    // CORREZIONE: Aggiunta logica per chiudere la scheda se aperta dalla modalità Giorno ed è vuota.
    const dayOptions = document.getElementById('day-selection-options');
    const daySelectorButton = document.getElementById('toggle-day-selector');
    const daySelectorTitle = document.getElementById('day-selector-title');
    const isCurrentlyOpen = !dayOptions.classList.contains('hidden');

    // Se l'utente sta per chiudere il selettore:
    if (isCurrentlyOpen) {
        const mainContainer = document.getElementById('exercises-container');
        const mainTitle = document.getElementById('main-exercises-title');
        const initialButton = document.getElementById('initial-add-button');

        // 1. Controlla se la sezione principale è stata aperta, ma non contiene nessun header giorno.
        if (!mainContainer.classList.contains('hidden') && mainContainer.children.length === 0) {
            // Caso: La sezione era visibile, ma l'utente non ha aggiunto nulla. Chiudi la sezione principale.
            mainContainer.classList.add('hidden');
            mainTitle.classList.add('hidden');
            initialButton.classList.remove('hidden');

            // Assicurati che il pulsante Crea Scheda torni al suo stato normale
            initialButton.textContent = '+ CREA SCHEDA';
            initialButton.classList.remove('bg-gray-500');
            initialButton.classList.add('bg-green-500');
        }

        // Nasconde il titolo del selettore quando si chiude
        daySelectorTitle.classList.add('hidden');
    } else {
        // Se l'utente sta per aprire il selettore:
        // 1. Mostra il titolo del selettore
        daySelectorTitle.classList.remove('hidden');
    }

    // Pulisce le altre sezioni e chiama la funzione toggle di base
    cleanupEmptySections('day-selector');
    window.toggleDaySelector();
}

// ==========================================================
// FUNZIONI DI BASE
// ==========================================================

/**
 * TOGGLE: Mostra/nasconde il campo note e cambia il testo del pulsante.
 */
window.toggleNotes = function() {
    const notesWrapper = document.getElementById('notes-container-wrapper');
    const notesTitle = document.getElementById('notes-title');
    const button = document.getElementById('add-notes-button');

    // Se è nascosto, lo openiamo
    if (notesWrapper.classList.contains('hidden')) {
        notesWrapper.classList.remove('hidden');
        notesTitle.classList.remove('hidden'); // Mostra il titolo
        button.textContent = '— RIMUOVI NOTE';
        button.classList.remove('bg-purple-600');
        button.classList.add('bg-gray-500');
    } else {
        // Se è visibile, lo nascondiamo (la logica di pulizia lo riaprirebbe se non vuoto)
        notesWrapper.classList.add('hidden');
        notesTitle.classList.add('hidden'); // Nasconde il titolo
        button.textContent = '+ AGGIUNGI NOTE';
        button.classList.remove('bg-gray-500');
        button.classList.add('bg-purple-600');
    }
}

/**
 * NUOVA FUNZIONE TOGGLE: Mostra/nasconde il campo nutrizione.
 */
window.toggleNutrition = function() {
    const nutritionWrapper = document.getElementById('nutrition-container-wrapper');
    const nutritionTitle = document.getElementById('nutrition-title');
    const button = document.getElementById('add-nutrition-button');

    // Se è nascosto, lo openiamo
    if (nutritionWrapper.classList.contains('hidden')) {
        // Genera gli input se sono vuoti (prima apertura)
        if (document.getElementById('nutrition-table-body').children.length === 0) {
            generateNutritionTableInputs();
        }
        nutritionWrapper.classList.remove('hidden');
        nutritionTitle.classList.remove('hidden'); // Mostra il titolo
        button.textContent = '— RIMUOVI ALIMENTAZIONE';
        button.classList.remove('bg-orange-600');
        button.classList.add('bg-gray-500');
    } else {
        // Se è visibile, lo nascondiamo
        nutritionWrapper.classList.add('hidden');
        nutritionTitle.classList.add('hidden'); // Nasconde il titolo
        button.textContent = '+ ALIMENTAZIONE';
        button.classList.remove('bg-gray-500');
        button.classList.add('bg-orange-600');
    }
}

/**
 * TOGGLE: Mostra/Nasconde i pulsanti di selezione del giorno.
 */
window.toggleDaySelector = function() {
    const options = document.getElementById('day-selection-options');
    const button = document.getElementById('toggle-day-selector');

    if (options.classList.contains('hidden')) {
        options.classList.remove('hidden');
        button.textContent = '— CHIUDI SELETTORE GIORNO';
        button.classList.remove('bg-lime-500');
        button.classList.add('bg-gray-500');
    } else {
        options.classList.add('hidden');
        button.textContent = '+ PIANIFICAZIONE GIORNO';
        button.classList.remove('bg-gray-500');
        button.classList.add('bg-lime-500');
    }
}


window.resetForm = function() { // AGGIORNATA PER ALIMENTAZIONE E NOME PT
    document.getElementById('user-name').value = '';
    document.getElementById('user-surname').value = '';
    document.getElementById('user-age').value = '';
    document.getElementById('user-weight').value = '';
    document.getElementById('expiry-date').value = '';
    document.getElementById('workout-type').value = '';
    document.getElementById('workout-notes').value = '';
    document.getElementById('pt-name').value = ''; // Aggiunto reset campo nome PT
    // Resetta la tabella nutrizionale
    document.querySelectorAll('#nutrition-input-table input[type="text"]').forEach(input => input.value = '');

    const today = new Date().toISOString().split('T')[0];
    document.getElementById('workout-date').value = today;

    document.getElementById('warmup-exercises-container').innerHTML = '';
    document.getElementById('exercises-container').innerHTML = '';
    document.getElementById('cooldown-exercises-container').innerHTML = '';

    // Pulizia stato Riscaldamento
    document.getElementById('warmup-title').classList.add('hidden');
    document.getElementById('add-warmup-button').textContent = '+ RISCALDAMENTO';
    document.getElementById('add-warmup-button').classList.remove('bg-gray-500');
    document.getElementById('add-warmup-button').classList.add('bg-yellow-500');

    // Pulizia stato Defaticamento
    document.getElementById('cooldown-title').classList.add('hidden');
    document.getElementById('add-cooldown-button').textContent = '+ DEFATICAMENTO';
    document.getElementById('add-cooldown-button').classList.remove('bg-gray-500');
    document.getElementById('add-cooldown-button').classList.add('bg-cyan-600');

    // Pulizia dello stato del pulsante Note
    const notesWrapper = document.getElementById('notes-container-wrapper');
    notesWrapper.classList.add('hidden');
    document.getElementById('notes-title').classList.add('hidden');
    document.getElementById('add-notes-button').textContent = '+ AGGIUNGI NOTE';
    document.getElementById('add-notes-button').classList.remove('bg-gray-500');
    document.getElementById('add-notes-button').classList.add('bg-purple-600');

    // Pulizia dello stato del pulsante Alimentazione (NUOVO)
    const nutritionWrapper = document.getElementById('nutrition-container-wrapper');
    nutritionWrapper.classList.add('hidden');
    document.getElementById('nutrition-title').classList.add('hidden');
    document.getElementById('add-nutrition-button').textContent = '+ ALIMENTAZIONE';
    document.getElementById('add-nutrition-button').classList.remove('bg-gray-500');
    document.getElementById('add-nutrition-button').classList.add('bg-orange-600');

    // Pulizia stato Crea Scheda
    document.getElementById('initial-add-button').textContent = '+ CREA SCHEDA';
    document.getElementById('initial-add-button').classList.remove('bg-gray-500');
    document.getElementById('initial-add-button').classList.add('bg-green-500');


    // Pulizia stato selettore giorno
    const dayOptions = document.getElementById('day-selection-options');
    dayOptions.classList.add('hidden');
    document.getElementById('day-selector-title').classList.add('hidden'); // Pulizia titolo
    document.getElementById('toggle-day-selector').textContent = '+ PIANIFICAZIONE GIORNO';
    document.getElementById('toggle-day-selector').classList.remove('bg-gray-500');
    document.getElementById('toggle-day-selector').classList.add('bg-lime-500');


    document.getElementById('main-exercises-title').classList.add('hidden');
    document.getElementById('exercises-container').classList.add('hidden');

    // MOSTRA: Il pulsante Crea Scheda
    document.getElementById('initial-add-button').classList.remove('hidden');

    const generalBtn = document.getElementById('general-add-exercise-button');
    if (generalBtn) generalBtn.remove();

    document.getElementById('exercises-container').querySelectorAll('.day-controls-wrapper, .next-day-button').forEach(btn => btn.remove());

    showMessage("SCHEDA RESETTATA. PRONTA PER UN NUOVO ALLENAMENTO!", 'success');
}

const MUSCLE_GROUPS = [
    { value: '', label: 'GRUPPO MUSCOLARE' },
    { value: 'Petto', label: 'PETTO' },
    { value: 'Dorso', label: 'DORSO' },
    { value: 'Gambe', label: 'GAMBE' },
    { value: 'Spalle', label: 'SPALLE' },
    { value: 'Bicipiti', label: 'BICIPITI' },
    { value: 'Tricipiti', label: 'TRICIPITI' },
    { value: 'Addome', label: 'ADDOME' },
    { value: 'Cardio', label: 'CARDIO' },
    { value: 'Altro', label: 'ALTRO' }
];

function getMuscleGroupSelectorHtml(isSimpleSet = false, initialValue = '') {
    if (isSimpleSet) return '';

    let groupOptions = MUSCLE_GROUPS.map(group =>
        `<option value="${group.value}" ${group.value.toUpperCase() === initialValue.toUpperCase() ? 'selected' : (group.value === '' && initialValue === '' ? 'disabled selected' : '')}>${group.label}</option>`
    ).join('');

    return `
        <div class="flex flex-col md:flex-row gap-3 items-center">
            <div class="md:w-40 flex-shrink-0">
                <label class="block md:hidden text-xs text-gray-500 mb-1">GRUPPO</label>
                <select data-field="muscle-group"
                        class="w-full rounded-lg p-2 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 bg-white">
                    ${groupOptions}
                </select>
            </div>
        </div>
    `;
}

window.toggleNoteInput = function(button) {
    const noteContainer = button.closest('.note-container');
    const noteInputWrapper = noteContainer.querySelector('.note-input-wrapper');

    button.classList.add('hidden');
    noteInputWrapper.classList.remove('hidden');
    noteInputWrapper.querySelector('input[data-field="note"]').focus();
}


function getSetRowHtml(type = 'main') {
    const isSimpleSet = (type === 'warmup' || type === 'cooldown');

    let loadBoxesHtml = '';
    for (let i = 0; i < MAX_LOAD_BOXES; i++) {
        loadBoxesHtml += `<input type="text" maxlength="3" class="load-box bg-white focus:outline-none focus:ring-1 focus:ring-indigo-500" placeholder="KG">`;
    }

    const noteToggleHtml = `
        <div class="note-container md:w-36 flex-shrink-0">
            <button type="button" onclick="toggleNoteInput(this)" class="bg-gray-200 text-gray-700 py-1 px-2 rounded-lg text-xs font-semibold hover:bg-gray-300 active:scale-95 w-full note-toggle-button">
                + AGGIUNGI NOTA
            </button>
            <div class="note-input-wrapper hidden mt-1">
                <input type="text" placeholder="SCRIVI NOTA QUI" data-field="note"
                       class="w-full rounded-lg p-2 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
            </div>
        </div>
    `;

    if (isSimpleSet) {
        const borderColor = type === 'warmup' ? 'border-yellow-300' : 'border-cyan-300';
        const bgColor = type === 'warmup' ? 'bg-yellow-50' : 'bg-cyan-50';
        const ringColor = type === 'warmup' ? 'focus:ring-yellow-500 focus:border-yellow-500' : 'focus:ring-cyan-500 focus:border:cyan-500';

        // CAMPO DURATA DIVISO IN MINUTI E SECONDI PER RISC/DEFAT
        return `
            <div class="set-line flex flex-col md:flex-row gap-3 md:items-center p-2 border-l-4 border-gray-200 bg-white shadow-inner rounded-r-lg">
                <div class="flex-grow flex flex-col md:flex-row gap-3 items-center">

                    <div class="md:w-36 flex flex-col items-start">
                        <label class="block md:hidden text-xs text-gray-500">DURATA</label>
                        <div class="flex gap-1 w-full">
                            <input type="number" placeholder="MIN" data-field="duration-min" min="0" max="99"
                                   class="w-1/2 rounded-lg p-2 border ${borderColor} ${ringColor} ${bgColor} text-sm">
                            <input type="number" placeholder="SEC" data-field="duration-sec" min="0" max="59"
                                   class="w-1/2 rounded-lg p-2 border ${borderColor} ${ringColor} ${bgColor} text-sm">
                        </div>
                    </div>

                    <span class="text-sm text-gray-500 self-center hidden md:block">${type === 'warmup' ? 'RISCALDAMENTO' : 'DEFATICAMENTO'}</span>

                    ${noteToggleHtml}
                </div>
                <button onclick="removeSet(this)"
                        class="remove-set-button bg-red-400 text-white p-2 rounded-lg hover:bg-red-500 transition duration-150 active:scale-95 text-sm md:w-24 flex-shrink-0">
                    RIMUOVI SET
                </button>
            </div>
        `;
    } else {
        // RECUPERO DIVISO IN MINUTI E SECONDI
        return `
            <div class="set-line flex flex-col md:flex-row gap-3 md:items-center p-2 border-l-4 border-gray-200 bg-white shadow-inner rounded-r-lg">
                <div class="flex-grow flex flex-col md:flex-row gap-3 items-center">

                    <div class="md:w-20">
                        <label class="block md:hidden text-xs text-gray-500">SERIE</label>
                        <input type="number" placeholder="SERIE" data-field="sets" min="1"
                               class="w-full rounded-lg p-2 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500">
                    </div>
                    <div class="md:w-28">
                        <label class="block md:hidden text-xs text-gray-500">RIPETIZIONI</label>
                        <input type="text" placeholder="RIPETIZIONI" data-field="reps" min="1"
                               class="w-full rounded-lg p-2 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500">
                    </div>

                    <div class="md:w-36 flex flex-col items-start">
                        <label class="block md:hidden text-xs text-gray-500">RECUPERO</label>
                        <div class="flex gap-1 w-full">
                            <input type="number" placeholder="MIN" data-field="rest-min" min="0" max="99"
                                   class="w-1/2 rounded-lg p-2 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
                            <input type="number" placeholder="SEC" data-field="rest-sec" min="0" max="59"
                                   class="w-1/2 rounded-lg p-2 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
                        </div>
                    </div>

                    <div class="flex-grow flex flex-wrap justify-center md:justify-start items-center p-1 border border-gray-200 rounded-lg bg-gray-50 mt-2 md:mt-0">
                        <label class="text-xs text-gray-500 hidden-on-print mb-1 mr-2 w-full md:w-auto">CARICO:</label>
                        <div class="flex flex-wrap gap-1">
                            ${loadBoxesHtml}
                        </div>
                    </div>

                    ${noteToggleHtml}

                </div>
                <button onclick="removeSet(this)"
                        class="remove-set-button bg-red-400 text-white p-2 rounded-lg hover:bg-red-500 transition duration-150 active:scale-95 text-sm md:w-24 flex-shrink-0">
                    RIMUOVI SET
                </button>
            </div>
        `;
    }
}

function createGeneralAddExerciseButtonElement() {
    let button = document.getElementById('general-add-exercise-button');
    if (!button) {
        button = document.createElement('button');
        button.id = 'general-add-exercise-button';
        button.textContent = '+ AGGIUNGI ALTRO ESERCIZIO';
        button.className = 'bg-purple-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-purple-600 transition duration-150 shadow-md active:scale-[0.99] dynamic-add-button text-sm flex-grow';
        button.setAttribute('onclick', "window.addExerciseRow('main', '', null, this.closest('.exercise-row'))");
    }
    return button;
}


function updateGeneralControlsPlacement() {
    const container = document.getElementById('exercises-container');
    const allExercises = Array.from(container.querySelectorAll('.exercise-row'));
    const lastExercise = allExercises.length > 0 ? allExercises[allExercises.length - 1] : null;

    // 1. Rimuove tutti i pulsanti generali esistenti per evitare duplicati
    container.querySelectorAll('.action-bar #general-add-exercise-button').forEach(btn => btn.remove());

    // 2. Se ci sono header giorno o non ci sono esercizi, esce.
    if (container.querySelector('.day-header') || allExercises.length === 0 || !lastExercise) {
        return;
    }

    // 3. Posiziona il pulsante sull'ultimo esercizio
    const lastActionBar = lastExercise.querySelector('.action-bar');
    const button = createGeneralAddExerciseButtonElement();

    if (lastActionBar && !lastActionBar.querySelector('#general-add-exercise-button')) {
         lastActionBar.appendChild(button);
    }
}

function createAddExerciseButton(dayId) {
    const button = document.createElement('button');
    button.textContent = '+ AGGIUNGI ALTRO ESERCIZIO';
    button.setAttribute('onclick', "addExerciseRow('main', '', null, this.closest('.exercise-row'))");
    button.className = 'bg-purple-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-purple-600 transition duration-150 shadow-md active:scale-[0.99] dynamic-add-button text-sm flex-grow';
    button.id = `add-exercise-for-${dayId}`;
    return button;
}

function createNextDayButton(currentDay) {
    const nextDayMap = {
        'Giorno A': 'Giorno B',
        'Giorno B': 'Giorno C',
        'Giorno C': 'Giorno D',
    };

    const nextDayLabel = nextDayMap[currentDay];
    if (!nextDayLabel) return null;

    const button = document.createElement('button');
    button.textContent = `+ AGGIUNGI ${nextDayLabel.toUpperCase()}`;
    button.setAttribute('onclick', `insertDayHeader('${nextDayLabel}')`);
    button.className = 'next-day-button bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-150 shadow-md active:scale-[0.98] text-sm flex-grow';
    return button;
}


window.addExerciseRow = function(type = 'main', muscleGroupValue = '', insertBeforeElement = null, prevExerciseRow = null) {
    const isWarmup = type === 'warmup';
    const isCooldown = type === 'cooldown';

    const containerId = isWarmup ? 'warmup-exercises-container' : (isCooldown ? 'cooldown-exercises-container' : 'exercises-container');
    const container = document.getElementById(containerId);

    const template = document.createElement('div');

    let baseClasses = 'exercise-row p-4 border rounded-xl shadow-md ';
    let styleClasses;
    let placeholderText;
    let addSetButtonLabel;
    let addSetColor;
    let typeLabel; // Definita qui

    if (isWarmup) {
        styleClasses = 'is-warmup border-yellow-500 bg-yellow-50';
        placeholderText = 'ESERCIZIO DI RISCALDAMENTO (ES: TAPIS ROULANT 5M)';
        typeLabel = 'RISCALDAMENTO:';
        addSetColor = 'orange';
        addSetButtonLabel = ''; // Rimosso per Riscaldamento
    } else if (isCooldown) {
        styleClasses = 'is-cooldown border-cyan-500 bg-cyan-50';
        placeholderText = 'ESERCIZIO DI DEFATICAMENTO (ES: STRETCHING GAMBE)';
        typeLabel = 'DEFATICAMENTO:';
        addSetColor = 'cyan';
        addSetButtonLabel = ''; // Rimosso per Defaticamento
    } else {
        styleClasses = 'border-gray-300 bg-gray-50';
        placeholderText = 'NOME ESERCIZIO (ES: PANCA PIANA)';
        addSetButtonLabel = '+ AGGIUNGI SERIE AGGIUNTIVA';
        typeLabel = '';
        addSetColor = 'indigo';
    }

    template.className = baseClasses + styleClasses;

    const setButtonHtml = addSetButtonLabel ? `
        <button onclick="addSetRowToExercise(this)"
                        class="add-set-button bg-${addSetColor}-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-${addSetColor}-600 transition duration-150 text-sm active:scale-[0.99] flex-grow">
            ${addSetButtonLabel}
        </button>
    ` : '';

    template.innerHTML = `
        <div class="flex flex-col md:flex-row gap-3 mb-3 md:items-center">
            <label class="hidden md:block text-sm font-medium text-gray-700 flex-shrink-0">${typeLabel}</label>

            ${getMuscleGroupSelectorHtml(isWarmup || isCooldown, muscleGroupValue)}

            <input type="text" placeholder="${placeholderText}"
                        data-field="name"
                        class="w-full md:flex-grow rounded-lg p-2 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500">

            <button onclick="removeExercise(this)"
                        class="remove-button bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition duration-150 active:scale-95 text-sm md:w-28 flex-shrink-0">
                RIMUOVI SCHEDA
            </button>
        </div>

        <div class="sets-container space-y-2 mt-4">
            </div>

        <div class="action-bar mt-4 flex flex-col md:flex-row gap-4">
            ${setButtonHtml}
        </div>
    `;

    // This logic is now handled by toggleMainExercises() and insertDayHeader()
    if (type === 'main' && !container.querySelector('.day-header') && container.children.length === 0) {
        document.getElementById('main-exercises-title').classList.remove('hidden');
        container.classList.remove('hidden');
    }

    // --- Logica di Inserimento ---
    if (prevExerciseRow && prevExerciseRow.classList.contains('exercise-row')) {
        // Caso 1: Inserimento sequenziale (cliccando "+ AGGIUNGI ALTRO ESERCIZIO")
        container.insertBefore(template, prevExerciseRow.nextElementSibling);

        const prevActionBar = prevExerciseRow.querySelector('.action-bar');
        if (prevActionBar) {
            // Rimuove i controlli del blocco giorno/generale dal vecchio elemento
            prevActionBar.querySelectorAll('.dynamic-add-button, .next-day-button, #general-add-exercise-button').forEach(btn => btn.remove());
        }

        const dayHeader = template.previousElementSibling;
        if (dayHeader && dayHeader.classList.contains('day-header')) {
            const dayId = dayHeader.getAttribute('data-day-id');
            const dayLabel = dayHeader.getAttribute('data-day-label');

            const actionBar = template.querySelector('.action-bar');
            actionBar.appendChild(createAddExerciseButton(dayId));
            const nextDayButton = createNextDayButton(dayLabel);
            if (nextDayButton) actionBar.appendChild(nextDayButton);
        }

        // FIX: Se non è un blocco giorno, riposiziona il pulsante generale sul nuovo elemento
        if (type === 'main' && !container.querySelector('.day-header')) {
            updateGeneralControlsPlacement();
        }

    } else if (insertBeforeElement && insertBeforeElement.classList.contains('day-header')) {
        // Caso 2: Inserimento dopo un header Giorno (prima riga del giorno)
        container.insertBefore(template, insertBeforeElement.nextElementSibling);

        const dayId = insertBeforeElement.getAttribute('data-day-id');
        const dayLabel = insertBeforeElement.getAttribute('data-day-label');

        const actionBar = template.querySelector('.action-bar');
        actionBar.appendChild(createAddExerciseButton(dayId));
        const nextDayButton = createNextDayButton(dayLabel);
        if (nextDayButton) actionBar.appendChild(nextDayButton);

    } else {
        // Caso 3: Inserimento iniziale (tramite "+ CREA SCHEDA") o Riscaldamento/Defaticamento

        // Per gli esercizi principali, assicuriamoci di rimuovere il pulsante generale
        // dalla riga finale precedente prima di appenderne una nuova (solo per sicurezza)
        if (type === 'main' && !container.querySelector('.day-header')) {
            const prevLastRow = container.querySelector('.exercise-row:last-of-type');
            if (prevLastRow) {
                prevLastRow.querySelector('.action-bar #general-add-exercise-button')?.remove();
            }
        }

        container.appendChild(template);

        // Posiziona il pulsante generale dopo l'inserimento iniziale
        if (type === 'main' && !container.querySelector('.day-header')) {
             updateGeneralControlsPlacement();
        }
    }
    // --- Fine Logica di Inserimento ---


    const setsContainer = template.querySelector('.sets-container');
    setsContainer.insertAdjacentHTML('beforeend', getSetRowHtml(type));
}

// Le funzioni addWarmupRow e addCooldownRow non sono più necessarie, sostituite dal toggle.

// Questa funzione rimane solo per gli esercizi PRINCIPALI
window.addSetRowToExercise = function(button) {
    const exerciseRow = button.closest('.exercise-row');
    const setsContainer = exerciseRow.querySelector('.sets-container');

    let type = 'main';

    setsContainer.insertAdjacentHTML('beforeend', getSetRowHtml(type));
}

window.removeSet = function(button) {
    const setLine = button.closest('.set-line');
    const setsContainer = setLine.parentElement;
    if (setsContainer.children.length > 1) {
        // Permette di rimuovere set solo dagli esercizi principali
        if (!setLine.closest('.is-warmup') && !setLine.closest('.is-cooldown')) {
             setLine.remove();
        } else {
            showMessage("RISCALDAMENTO E DEFATICAMENTO DEVONO AVERE UNA SOLA RIGA DI DURATA.", 'error');
        }
    } else {
        // Non permettere di rimuovere l'unica riga del riscaldamento/defaticamento,
        // ma solo l'esercizio intero.
         if (setLine.closest('.is-warmup') || setLine.closest('.is-cooldown')) {
              showMessage("RIMUOVI L'INTERO ESERCIZIO DI RISCALDAMENTO/DEFATICAMENTO USANDO 'RIMUOVI SCHEDA'.", 'error');
         } else {
              showMessage("OGNI ESERCIZIO DEVE AVERE ALMENO UNA RIGA DI SET/DURATA.", 'error');
         }
    }
}

window.removeExercise = function(button) {
    const row = button.closest('.exercise-row');
    if (!row) return;

    const container = row.parentElement;
    const isMainExercise = container.id === 'exercises-container';

    // 1. Logica di gestione dei controlli dinamici (solo se in modalità Giorno)
    let controlsToTransfer = null;
    if (isMainExercise && container.querySelector('.day-header')) {
        const controls = row.querySelector('.action-bar')?.querySelectorAll('.dynamic-add-button, .next-day-button');
        if (controls?.length > 0) {
             controlsToTransfer = Array.from(controls);
        }
    }

    // 2. Rimuovi l'elemento
    row.remove();

    // 3. Gestione ripristino per Riscaldamento / Defaticamento
    if (!isMainExercise) {
        // Se il container Warmup o Cooldown è ora vuoto, chiudi la sezione principale
         if (container.children.length === 0) {
             if (container.id === 'warmup-exercises-container') {
                 document.getElementById('warmup-title').classList.add('hidden');
                 document.getElementById('add-warmup-button').textContent = '+ RISCALDAMENTO';
                 document.getElementById('add-warmup-button').classList.remove('bg-gray-500');
                 document.getElementById('add-warmup-button').classList.add('bg-yellow-500');
             } else if (container.id === 'cooldown-exercises-container') {
                 document.getElementById('cooldown-title').classList.add('hidden');
                 document.getElementById('add-cooldown-button').textContent = '+ DEFATICAMENTO';
                 document.getElementById('add-cooldown-button').classList.remove('bg-gray-500');
                 document.getElementById('add-cooldown-button').classList.add('bg-cyan-600');
             }
         }
        return;
    }

    // 4. Gestione Principale / Pianificazione Giorno

    const remainingExercises = container.querySelectorAll('.exercise-row');
    const remainingHeaders = container.querySelectorAll('.day-header');

    if (remainingExercises.length === 0 && remainingHeaders.length === 0) {
        // Scenario A: TUTTO GONE. Ripristina lo stato iniziale ("Rimuovi Crea Scheda / Pianifica Giorno").
        document.getElementById('main-exercises-title').classList.add('hidden');
        container.classList.add('hidden');
        const initialButton = document.getElementById('initial-add-button');
        initialButton.classList.remove('hidden');
        // FIX: Reset del testo/colore del pulsante Crea Scheda al suo stato iniziale
        initialButton.textContent = '+ CREA SCHEDA';
        initialButton.classList.remove('bg-gray-500');
        initialButton.classList.add('bg-green-500');
        return;
    }

    // Scenario B: Day Mode cleanup (transfer controls)
    if (container.querySelector('.day-header') && controlsToTransfer) {
        const allExercises = Array.from(container.querySelectorAll('.exercise-row'));
        const newLastExercise = allExercises[allExercises.length - 1];

        if (newLastExercise) {
            const newActionBar = newLastExercise.querySelector('.action-bar');
            if (newActionBar) {
                controlsToTransfer.forEach(btn => newActionBar.appendChild(btn));
            }
        } else {
            // Se non ci sono più esercizi in un blocco giorno (ovvero è stato rimosso l'unico esercizio)
            // Rimuoviamo il contenitore principale.
            container.innerHTML = '';
            document.getElementById('main-exercises-title').classList.add('hidden');
            document.getElementById('exercises-container').classList.add('hidden');
            document.getElementById('initial-add-button').classList.remove('hidden');
            document.getElementById('initial-add-button').textContent = '+ CREA SCHEDA';
            document.getElementById('initial-add-button').classList.remove('bg-gray-500');
            document.getElementById('initial-add-button').classList.add('bg-green-500');
        }
    } else if (!container.querySelector('.day-header')) {
        // Scenario C: Simple Mode cleanup (reposition general button)
        updateGeneralControlsPlacement();
    }
}


window.toggleDaySelector = function() {
    const options = document.getElementById('day-selection-options');
    const button = document.getElementById('toggle-day-selector');

    if (options.classList.contains('hidden')) {
        options.classList.remove('hidden');
        button.textContent = '— CHIUDI SELETTORE GIORNO';
        button.classList.remove('bg-lime-500');
        button.classList.add('bg-gray-500');
    } else {
        options.classList.add('hidden');
        button.textContent = '+ PIANIFICAZIONE GIORNO';
        button.classList.remove('bg-gray-500');
        button.classList.add('bg-lime-500');
    }
}

window.insertDayHeader = function(day) {
    // Chiama la pulizia per sicurezza
    cleanupEmptySections();

    const exercisesContainer = document.getElementById('exercises-container');

    // Rimuove tutti i pulsanti di controllo dinamici preesistenti dalla vecchia riga se presente.
    exercisesContainer.querySelectorAll('.dynamic-add-button, .next-day-button, #general-add-exercise-button').forEach(btn => btn.remove());
    exercisesContainer.querySelectorAll('.day-controls-wrapper').forEach(btn => btn.remove());

    const initialAddButton = document.getElementById('initial-add-button');
    if (initialAddButton) {
        initialAddButton.classList.add('hidden');
        // Assicurati che il pulsante sia nel suo stato 'CREA SCHEDA' se non fosse già nascosto
        initialAddButton.textContent = '+ CREA SCHEDA';
        initialAddButton.classList.remove('bg-gray-500'); // FIX: Cambiato 'initialButton' con 'initialAddButton'
        initialAddButton.classList.add('bg-green-500');
    }

    const mainTitle = document.getElementById('main-exercises-title');
    if (mainTitle) mainTitle.classList.add('hidden');

    exercisesContainer.classList.remove('hidden');

    const dayId = Date.now();

    const header = document.createElement('h4');
    header.className = 'day-header text-xl font-bold text-indigo-700 mt-8 mb-4 border-b pb-2 pt-4';
    header.setAttribute('data-day-label', day);
    header.setAttribute('data-day-id', dayId);
    header.textContent = day.toUpperCase();
    exercisesContainer.appendChild(header);

    // Uso il nuovo header come elemento di inserimento 'before' per la prima riga
    window.addExerciseRow('main', '', header);

    window.toggleDaySelector();
    document.getElementById('workout-type').value = "PIANIFICAZIONE DETTAGLIATA";
}

/**
 * Genera l'HTML per la riga di intestazione della tabella, adattandola alla presenza della colonna Nota.
 * @param {string} type - Tipo di esercizio ('main', 'warmup', 'cooldown').
 * @param {boolean} includeNote - Indica se la colonna Nota deve essere inclusa.
 */
function getThemedTableHeaderRowHtml(type = 'main', includeNote) {
    if (type === 'warmup' || type === 'cooldown') {
        const durationLabel = 'DURATA/SET';
        const phaseLabel = type === 'warmup' ? 'RISCALDAMENTO' : 'DEFATICAMENTO'; // Etichetta della Fase

        // CORREZIONE CRITICA: La Durata/Set deve coprire sempre 4 colonne (Serie, Rip, Rec, Carico)
        const colspanValue = 4;

        return `
            <tr class="bg-indigo-600 text-white repeat-header">
                <th class="py-2 px-1 text-left">${phaseLabel}</th>
                ${includeNote ? `<th class="py-2 px-1 text-left">NOTA</th>` : ''}
                <th class="py-2 px-1 text-center" colspan="${colspanValue}">${durationLabel}</th>
            </tr>
        `;
    } else {
        return `
            <tr class="bg-indigo-600 text-white repeat-header">
                <th class="py-2 px-1 text-left">ESERCIZIO</th>
                ${includeNote ? `<th class="py-2 px-1 text-left">NOTA</th>` : ''}
                <th class="py-2 px-1 text-center">SERIE / DURATA</th>
                <th class="py-2 px-1 text-center">RIPETIZIONI</th>
                <th class="py-2 px-1 text-center">RECUPERO</th>
                <th class="py-2 px-1 text-center">CARICO EFFETTIVO</th>
            </tr>
        `;
    }
}

/**
 * Genera le righe della tabella nutrizionale con campi di input.
 */
function generateNutritionTableInputs() {
    const tbody = document.getElementById('nutrition-table-body');
    if (!tbody) return;

    let html = '';
    DAYS_OF_WEEK.forEach(day => {
        html += `<tr class="border-b border-gray-200 hover:bg-gray-50">`;
        html += `<td class="py-2 px-3 text-left font-semibold text-gray-800 border-r border-gray-300">${day}</td>`;

        MEALS.forEach((meal, mealIndex) => {
            // Genera una textarea o un input più grande per più spazio di inserimento
            html += `<td class="py-1 px-1">`;
            html += `<input type="text" data-day="${day}" data-meal="${mealIndex}" class="nutrition-input w-full p-2 border border-gray-300 rounded-lg text-sm" placeholder="Indicazioni pasto">`;
            html += `</td>`;
        });

        html += `</tr>`;
    });

    tbody.innerHTML = html;
}

/**
 * Raccoglie i dati dalla tabella nutrizionale e genera la tabella HTML per la stampa.
 * Ritorna: L'HTML della tabella per la stampa se ci sono dati, altrimenti una stringa vuota.
 */
function collectNutritionTableData() {
    const table = document.getElementById('nutrition-input-table');
    if (!table) return '';

    let tableHtml = '<table id="printable-nutrition-table" class="min-w-full text-sm">';
    let bodyHtml = '<tbody>';
    let hasData = false;

    // Header della tabella stampata
    tableHtml += '<thead><tr class="bg-gray-100">';
    tableHtml += '<th class="py-2 px-3 text-left">GIORNO</th>';
    MEALS.forEach(meal => {
        tableHtml += `<th class="py-2 px-3 text-center">${meal}</th>`;
    });
    tableHtml += '</tr></thead>';

    // Corpo della tabella
    DAYS_OF_WEEK.forEach(day => {
        let rowContent = '';
        let rowHasData = false;

        // Cella Giorno
        rowContent += `<td class="font-semibold text-gray-800">${day}</td>`;

        // Celle Pasti
        MEALS.forEach((meal, mealIndex) => {
            const inputSelector = `input[data-day="${day}"][data-meal="${mealIndex}"]`;
            const input = table.querySelector(inputSelector);
            const value = input ? input.value.trim().toUpperCase() : '';

            if (value) {
                rowHasData = true;
                hasData = true;
            }
            rowContent += `<td>${value || '-'}</td>`;
        });

        // Includi la riga solo se contiene dati
        if (rowHasData) {
            bodyHtml += `<tr>${rowContent}</tr>`;
        }
    });

    bodyHtml += '</tbody>';

    if (hasData) {
        tableHtml += bodyHtml;
        tableHtml += '</table>';
        return tableHtml;
    }

    return '';
}

window.collectWorkoutData = function() {
    const name = document.getElementById('user-name').value.trim().toUpperCase() || 'N/D';
    const surname = document.getElementById('user-surname').value.trim().toUpperCase() || 'N/D';
    const age = document.getElementById('user-age').value.trim().toUpperCase() || 'N/D';
    const weight = document.getElementById('user-weight').value.trim().toUpperCase() || 'N/D';
    const date = document.getElementById('workout-date').value;
    const expiryDate = document.getElementById('expiry-date').value;
    const type = document.getElementById('workout-type').value.toUpperCase() || 'N/D';
    const notes = document.getElementById('workout-notes').value.trim().toUpperCase();
    const nutrition = collectNutritionTableData();

    if (!date) {
        showMessage("SELEZIONA LA DATA DELL'ALLENAMENTO.", 'error');
        return null;
    }

    return { name, surname, age, weight, date, expiryDate, type, notes, nutrition };
}


/**
 * Raccoglie tutti gli esercizi (riscaldamento, principale, defaticamento) in un unico array.
 * Ritorna null se la validazione dei nomi degli esercizi fallisce.
 */
 window.collectAllExercisesData = function() {
    const exercisesContainer = document.getElementById('exercises-container');
    const warmupContainer = document.getElementById('warmup-exercises-container');
    const cooldownContainer = document.getElementById('cooldown-exercises-container');

    const warmupExercises = warmupContainer.querySelectorAll('.exercise-row');
    const cooldownExercises = cooldownContainer.querySelectorAll('.exercise-row');

    const mainElements = Array.from(exercisesContainer.children).filter(el =>
        (el.classList.contains('exercise-row') || el.classList.contains('day-header'))
    );

    let currentDay = '';
    const finalExercises = [];

    function extractSets(row, isSimpleSet) {
          const sets = [];
          const MIN_ABBR = 'min';
          const SEC_ABBR = 'sec';

          row.querySelectorAll('.set-line').forEach(setLine => {
              const note = setLine.querySelector('[data-field="note"]');
              const noteValue = (note ? note.value.trim() : '').toUpperCase();

              let restValue = 'N/D';
              if (isSimpleSet) {
                  const minInput = setLine.querySelector('[data-field="duration-min"]');
                  const secInput = setLine.querySelector('[data-field="duration-sec"]');
                  const min = minInput ? minInput.value.trim().toUpperCase() : '';
                  const sec = secInput ? secInput.value.trim().toUpperCase() : '';

                  if (min && sec) {
                      restValue = `${min} ${MIN_ABBR} ${sec} ${SEC_ABBR}`;
                  } else if (min) {
                      restValue = `${min} ${MIN_ABBR}`;
                  } else if (sec) {
                      restValue = `${sec} ${SEC_ABBR}`;
                  } else {
                      restValue = 'N/D';
                  }
                  if (restValue !== 'N/D') sets.push({ duration: restValue, note: noteValue });
              } else {
                  const s = setLine.querySelector('[data-field="sets"]').value.trim().toUpperCase();
                  const r = setLine.querySelector('[data-field="reps"]').value.trim().toUpperCase();
                  const min = setLine.querySelector('[data-field="rest-min"]').value.trim().toUpperCase();
                  const sec = setLine.querySelector('[data-field="rest-sec"]').value.trim().toUpperCase();

                  if (min && sec) {
                      restValue = `${min} ${MIN_ABBR} ${sec} ${SEC_ABBR}`;
                  } else if (min) {
                      restValue = `${min} ${MIN_ABBR}`;
                  } else if (sec) {
                      restValue = `${sec} ${SEC_ABBR}`;
                  } else {
                      restValue = 'N/D';
                  }

                  const actualLoads = Array.from(setLine.querySelectorAll('.load-box')).map(input => input.value.trim().toUpperCase() || null);

                  if (s || r || restValue !== 'N/D') {
                      sets.push({
                          sets: s || 'N/D',
                          reps: r || 'N/D',
                          rest: restValue,
                          actualLoads: actualLoads,
                          note: noteValue
                      });
                  }
              }
          });
          return sets;
    }

    for (const row of warmupExercises) {
        const exerciseName = row.querySelector('[data-field="name"]').value.trim().toUpperCase();
        if (!exerciseName) {
            showMessage(`COMPILA IL NOME PER TUTTI GLI ESERCIZI (RISCALDAMENTO).`, 'error');
            return null;
        }
        const sets = extractSets(row, true);
        if (sets.length > 0) finalExercises.push({ name: exerciseName, day: '', muscleGroup: '', sets: sets, isWarmup: true, isCooldown: false });
    }

    for (const el of mainElements) {
        if (el.classList.contains('day-header')) {
            currentDay = el.getAttribute('data-day-label');
            finalExercises.push({ isHeader: true, day: currentDay.toUpperCase() });
            continue;
        }
        if (el.classList.contains('exercise-row')) {
            const row = el;
            const exerciseName = row.querySelector('[data-field="name"]').value.trim().toUpperCase();
            const muscleGroup = (row.querySelector('[data-field="muscle-group"]').value || '').toUpperCase();

            if (!exerciseName) {
                showMessage(`COMPILA IL NOME PER TUTTI GLI ESERCIZI (${currentDay.toUpperCase() || 'PRINCIPALE'}).`, 'error');
                return null;
            }
            const sets = extractSets(row, false);
            if (sets.length > 0) finalExercises.push({ name: exerciseName, day: currentDay.toUpperCase(), muscleGroup: muscleGroup, sets: sets, isWarmup: false, isCooldown: false });
        }
    }

    for (const row of cooldownExercises) {
        const exerciseName = row.querySelector('[data-field="name"]').value.trim().toUpperCase();

        if (!exerciseName) {
            showMessage(`COMPILA IL NOME PER TUTTI GLI ESERCIZI (DEFATICAMENTO).`, 'error');
            return null;
        }

        const sets = extractSets(row, true);
        if (sets.length > 0) finalExercises.push({ name: exerciseName, day: '', muscleGroup: '', sets: sets, isWarmup: false, isCooldown: true });
    }

    if (finalExercises.filter(ex => !ex.isHeader).length === 0) {
        return null;
    }

    return finalExercises;
}

// FUNZIONE: Genera e Stampa (AGGIORNATA PER ALIMENTAZIONE, LOGO RIMOSSO E NOME PT)
window.generateAndPrint = function() {
    // 1. Pulizia e metadati (verifica la data)
    cleanupEmptySections();
    const data = window.collectWorkoutData();
    if (!data) return; // Si ferma se la data è mancante

    // 2. Raccolta esercizi e validazione
    const exercisesToPrint = window.collectAllExercisesData();

    // Verifica se ci sono esercizi validi (escludendo gli header Giorno)
    if (!exercisesToPrint) {
        showMessage("AGGIUNGI ALMENO UN ESERCIZIO (CON NOME COMPILATO) ALLA SCHEDA.", 'error');
        return;
    }

    // --- NUOVA LOGICA CRITICA: Verifica se la colonna Nota deve essere inclusa ---
    const includeNoteColumn = exercisesToPrint.some(ex =>
        !ex.isHeader && ex.sets.some(set => set.note && set.note.length > 0)
    );
    const totalColspan = includeNoteColumn ? 6 : 5;
    // -------------------------------------------------------------------------

    // 3. Preparazione finale e stampa
    const notes = data.notes;
    const nutrition = data.nutrition;
    const workoutsContainer = document.getElementById('print-container');

    const date = new Date(data.date + 'T00:00:00');
    const formattedDate = date.toLocaleDateString('it-IT', { year: 'numeric', month: 'long', day: 'numeric' }).toUpperCase();

    let expiryHtml = '';
    if (data.expiryDate) {
        const expiryDate = new Date(data.expiryDate + 'T00:00:00');
        const formattedExpiryDate = expiryDate.toLocaleDateString('it-IT', { year: 'numeric', month: 'long', day: 'numeric' }).toUpperCase();
        expiryHtml = `<p class="text-sm font-semibold mt-1">VALIDA FINO AL: ${formattedExpiryDate}</p>`;
    }

    const userInfoHtml = `
        <div class="text-sm space-y-1 mb-4 grid grid-cols-2">
            <p><span class="font-medium">ATLETA:</span> ${data.name} ${data.surname}</p>
            <p><span class="font-medium">TIPO:</span> <span class="font-bold">${data.type}</span></p>
            <p><span class="font-medium">ETÀ:</span> ${data.age} ANNI</p>
            <p><span class="font-medium">PESO:</span> ${data.weight} KG</p>
        </div>
    `;

    let exercisesHtml = '';
    let currentBlockType = null;
    const noteColspanForSimpleSet = 4;

    exercisesToPrint.forEach(ex => {
        const isWarmup = ex.isWarmup || false;
        const isCooldown = ex.isCooldown || false;
        const nextBlockType = ex.isHeader ? 'header' : (isWarmup ? 'warmup' : (isCooldown ? 'cooldown' : 'main'));

        if (nextBlockType === 'header') {
            exercisesHtml += `<tr><td colspan="${totalColspan}"><div class="day-header-print">${ex.day}</div></td></tr>`;
            exercisesHtml += getThemedTableHeaderRowHtml('main', includeNoteColumn);
            currentBlockType = 'main';
            return;
        }

        if (currentBlockType === null || (nextBlockType !== currentBlockType && currentBlockType !== 'main') || (currentBlockType === 'main' && nextBlockType !== 'main') || (nextBlockType === 'main' && currentBlockType !== 'main')) {
             exercisesHtml += getThemedTableHeaderRowHtml(nextBlockType, includeNoteColumn);
        }

        currentBlockType = nextBlockType;

        ex.sets.forEach((set, index) => {
            let exerciseNameCell;
            const noteValue = set.note || '-';
            const noteCellHtml = includeNoteColumn ?
                                `<td class="py-2 px-1 text-left text-xs">${noteValue}</td>` : '';

            let setsRepsRestLoadHtml; // Dichiarazione della variabile

            if (isWarmup || isCooldown) {
                if (index === 0) {
                    exerciseNameCell = `<td class="py-2 px-1">${ex.name}</td>`;
                } else {
                    exerciseNameCell = `<td class="py-2 px-1"></td>`;
                }
                const duration = set.duration || 'N/D';
                setsRepsRestLoadHtml = `
                    ${noteCellHtml}
                    <td class="py-2 px-1 text-center" colspan="${noteColspanForSimpleSet}">${duration}</td>
                `;
            } else {
                 if (index === 0) {
                    const groupDisplay = ex.muscleGroup ?
                        `<span class="text-xs ml-2">(${ex.muscleGroup})</span>` : '';
                    exerciseNameCell = `<td class="py-2 px-1">${ex.name}${groupDisplay}</td>`;
                } else {
                    exerciseNameCell = `<td class="py-2 px-1"></td>`;
                }
                const restValue = set.rest || 'N/D';
                let actualLoadsHtml = '';
                for (let i = 0; i < MAX_LOAD_BOXES; i++) {
                     actualLoadsHtml += `<input type="text" class="print-input" maxlength="3" readonly>`;
                }
                setsRepsRestLoadHtml = `
                    ${noteCellHtml}
                    <td class="py-2 px-1 text-center">${set.sets}</td>
                    <td class="py-2 px-1 text-center">${set.reps}</td>
                    <td class="py-2 px-1 text-center text-sm">${restValue}</td> <td class="py-2 px-1 text-left">
                        <div class="print-load-container">
                            ${actualLoadsHtml}
                        </div>
                    </td>
                `;
            }

            let rowClass = isWarmup ? 'is-warmup' : (isCooldown ? 'is-cooldown' : '');
            if (index > 0) {
                rowClass += ' additional-set-row';
            }

            exercisesHtml += `
                <tr class="${rowClass}">
                    ${exerciseNameCell}
                    ${setsRepsRestLoadHtml}
                </tr>
            `;
        });
    });

    const notesHtml = notes ? `
        <div class="mt-4 p-3 bg-gray-50 border rounded-lg text-sm">
            <p class="font-bold mb-1">NOTE ALLENAMENTO:</p>
            <p>${notes.replace(/\n/g, '<br>')}</p>
        </div>
    ` : '';

    const nutritionHtml = nutrition ? `
        <div class="mt-4 p-3 bg-gray-50 border rounded-lg text-sm">
            <p class="font-bold mb-1 text-red-600">INDICAZIONI ALIMENTARI:</p>
            ${nutrition}
        </div>
    ` : '';

    const cardTitleHtml = `
        <div class="flex justify-between items-start mb-4 border-b pb-2">
            <div>
                <h3 class="text-xl font-extrabold text-red-600">SCHEDA DI ALLENAMENTO</h3>
                <p class="text-lg font-bold mt-1">DATA: ${formattedDate}</p>
                ${expiryHtml}
            </div>
            <h1 class="text-3xl font-extrabold tracking-tight gymfit-logo-print">GYMFIT</h1>
        </div>
    `;

    // ******** RIGHE PER LEGGERE IL NOME PT ********
    const ptNameValue = document.getElementById('pt-name').value.trim().toUpperCase() || '';
    const ptNameToPrint = ptNameValue ? `PT ${ptNameValue}` : 'PT';
    // ******** FINE RIGHE NOME PT ********

    const cardHtml = `
        <div class="workout-card bg-white p-6 rounded-xl" id="printable-workout">
            ${cardTitleHtml}
            ${userInfoHtml}
            <table class="min-w-full text-sm">
                <tbody>
                    ${exercisesHtml}
                </tbody>
            </table>
            ${notesHtml}
            ${nutritionHtml}
            <p class="text-xs text-center mt-4">${ptNameToPrint}</p>
        </div>
    `;

    workoutsContainer.innerHTML = cardHtml;

    window.printCard('printable-workout');
} // <-- Parentesi graffa di chiusura della funzione generateAndPrint

window.printCard = function(targetId) {
    const targetCard = document.getElementById(targetId);
    if (!targetCard) return;

    document.getElementById('workout-form').style.display = 'none';
    document.querySelector('footer').style.display = 'none';

    targetCard.style.display = 'block';
    window.print();

    // MODIFICA: Aumentato il timeout per dare più tempo al salvataggio PDF su mobile
    setTimeout(() => {
        document.getElementById('workout-form').style.display = 'block';
        document.querySelector('footer').style.display = 'block';
        targetCard.style.display = 'none';
        showMessage("SCHEDA PRONTA PER LA STAMPA/PDF.", 'success');
    }, 1500); // <-- Aumentato da 500 a 1500 (1.5 secondi)
}


// --- Inizializzazione all'Avvio ---
window.onload = function() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('workout-date').value = today;

    // Genera la tabella nutrizionale all'avvio
    generateNutritionTableInputs();
};