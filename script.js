// DOM Element References
const form = document.getElementById('converterForm');
const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const swapButton = document.getElementById('swapButton');
const resultDisplay = document.getElementById('conversionResult');
const errorMessage = document.getElementById('errorMessage');

const API_URL = 'https://api.frankfurter.app';

// --- Utility Functions ---

/** Clears any previous error message. */
const clearError = () => {
    errorMessage.textContent = '';
};

/** Displays an error message. */
const displayError = (message) => {
    errorMessage.textContent = `Error: ${message}`;
    resultDisplay.textContent = 'Please try again.';
};

/** Populates the currency select dropdowns. */
async function fetchCurrencies() {
    clearError();
    try {
        const response = await fetch(`${API_URL}/currencies`);
        if (!response.ok) {
            throw new Error('Could not fetch currency list.');
        }
        const data = await response.json();
        const currencies = Object.keys(data).sort(); // Get sorted currency codes

        currencies.forEach(currencyCode => {
            const optionFrom = document.createElement('option');
            optionFrom.value = currencyCode;
            optionFrom.textContent = `${currencyCode} - ${data[currencyCode]}`;
            fromCurrencySelect.appendChild(optionFrom);

            const optionTo = document.createElement('option');
            optionTo.value = currencyCode;
            optionTo.textContent = `${currencyCode} - ${data[currencyCode]}`;
            toCurrencySelect.appendChild(optionTo);
        });

        // Set default values
        fromCurrencySelect.value = 'USD';
        toCurrencySelect.value = 'EUR';

    } catch (error) {
        console.error('Fetch Currencies Error:', error);
        displayError(error.message);
    }
}

/** Handles the core currency conversion logic. */
async function convertCurrency() {
    clearError();

    const amount = parseFloat(amountInput.value);
    const from = fromCurrencySelect.value;
    const to = toCurrencySelect.value;

    // --- Validation ---
    if (isNaN(amount) || amount <= 0) {
        displayError('Please enter a valid amount greater than zero.');
        return;
    }
    if (from === to) {
        displayError('Source and target currency cannot be the same.');
        return;
    }

    // --- API Call ---
    try {
        // Construct the URL for the conversion request
        const url = `${API_URL}/latest?amount=${amount}&from=${from}&to=${to}`;
        const response = await fetch(url);

        if (!response.ok) {
             throw new Error('Failed to fetch exchange rate data.');
        }

        const data = await response.json();
        const rate = data.rates[to];
        
        if (!rate) {
            throw new Error(`Rate for ${to} not available.`);
        }

        // The API returns the converted amount directly in the 'rates' object for the target currency
        const convertedAmount = rate; // The result is already amount * rate

        // --- Display Result ---
        const formattedAmount = convertedAmount.toFixed(2);
        
        resultDisplay.innerHTML = `
            ${amount.toFixed(2)} ${from} = 
            <strong>${formattedAmount} ${to}</strong>
        `;

        // Optional: Automatic clearing of input after conversion
        // amountInput.value = ''; 
        
    } catch (error) {
        console.error('Conversion Error:', error);
        displayError(error.message);
    }
}

// --- Event Handlers ---

/** Handles form submission for conversion. */
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent default form submission
    convertCurrency();
});

/** Handles the swap button click. */
swapButton.addEventListener('click', () => {
    clearError();
    const temp = fromCurrencySelect.value;
    fromCurrencySelect.value = toCurrencySelect.value;
    toCurrencySelect.value = temp;

    // Automatically convert after swap
    convertCurrency(); 
});

// --- Initialization ---

// Load currencies when the page loads
fetchCurrencies();