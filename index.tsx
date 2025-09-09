// Data for different bird types with emojis
const BIRD_DATA = {
  "🐔 دجاج": { "مدة_التفريخ": 21, "يوم_النقل": 18 },
  "🐦 سمان": { "مدة_التفريخ": 18, "يوم_النقل": 15 },
  "🦆 بط": { "مدة_التفريخ": 28, "يوم_النقل": 25 },
  "🦆 بط مسكوفي": { "مدة_التفريخ": 35, "يوم_النقل": 31 },
  "🪿 أوز": { "مدة_التفريخ": 31, "يوم_النقل": 27 },
  "🦃 رومي": { "مدة_التفريخ": 28, "يوم_النقل": 25 }
};

// DOM Elements
const birdSelect = document.getElementById('bird-select') as HTMLSelectElement;
const dateInput = document.getElementById('date-input') as HTMLInputElement;
const calculationForm = document.getElementById('calculation-form') as HTMLFormElement;
const resultContainer = document.getElementById('result-container') as HTMLDivElement;

/**
 * Populates the bird selection dropdown from BIRD_DATA.
 */
function populateBirdSelect(): void {
    for (const key in BIRD_DATA) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = key;
        birdSelect.appendChild(option);
    }
}

/**
 * Formats a Date object into a DD-MM-YYYY string.
 * @param date The date object to format.
 * @returns Formatted date string.
 */
function formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
}

/**
 * Adds a specified number of days to a date.
 * @param date The starting date.
 * @param days The number of days to add.
 * @returns A new Date object with the added days.
 */
function addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

/**
 * Parses a date string in DD-MM-YYYY format into a Date object.
 * @param str The date string to parse.
 * @returns A Date object or null if parsing fails.
 */
function parseDate(str: string): Date | null {
    const parts = str.split(/[-/.]/); // Use regex to support multiple separators
    if (parts.length !== 3) return null;
    
    const [day, month, year] = parts.map(p => parseInt(p, 10));

    if (isNaN(day) || isNaN(month) || isNaN(year) || year < 1000 || month < 1 || month > 12 || day < 1 || day > 31) {
        return null;
    }
    // JavaScript's Date month is 0-indexed.
    return new Date(year, month - 1, day);
}

/**
 * Renders the calculation result or an error message in the DOM.
 * @param text The string to display.
 */
function renderResult(text: string): void {
    resultContainer.innerHTML = ''; // Clear previous result

    const card = document.createElement('div');
    card.className = 'result-card';

    const content = document.createElement('p');
    content.className = 'result-content';
    content.textContent = text;
    card.appendChild(content);

    // Only add the footer if it's a successful calculation, not an error message.
    if (!text.startsWith('⚠')) {
        const footer = document.createElement('p');
        footer.className = 'result-footer';
        footer.textContent = '📌 إعداد: م/ مصطفى الديب';
        card.appendChild(footer);
    }
    
    resultContainer.appendChild(card);
    // Add animation class after a short delay
    setTimeout(() => card.classList.add('animate'), 10);
}

/**
 * Handles the form submission for calculation.
 * @param event The form submission event.
 */
function handleCalculation(event: Event): void {
    event.preventDefault();

    const birdKey = birdSelect.value as keyof typeof BIRD_DATA;
    const dateStr = dateInput.value;

    if (!birdKey || !dateStr) {
        renderResult("⚠ من فضلك أدخل كل البيانات");
        return;
    }

    const startDate = parseDate(dateStr);
    if (!startDate || isNaN(startDate.getTime())) {
        renderResult("⚠ التاريخ غير صحيح. الصيغة المطلوبة: DD-MM-YYYY");
        return;
    }

    const birdData = BIRD_DATA[birdKey];
    const incubationPeriod = birdData["مدة_التفريخ"];
    const transferDay = birdData["يوم_النقل"];

    const inputStr = formatDate(startDate);
    const sortDate = addDays(startDate, 10); // Sorting is always after 10 days
    const transferDate = addDays(startDate, transferDay);
    const hatchDate = addDays(startDate, incubationPeriod);

    const resultText = [
        birdKey,
        `📅 الإدخال: ${inputStr}`,
        `🔍 الفرز: ${formatDate(sortDate)}`,
        `🚚 النقل: ${formatDate(transferDate)}`,
        `🐣 الفقس: ${formatDate(hatchDate)}`
    ].join('\n');

    renderResult(resultText);
}

/**
 * Initializes the application.
 */
function initializeApp(): void {
    populateBirdSelect();
    calculationForm.addEventListener('submit', handleCalculation);
    // Display an initial instructional message
    resultContainer.innerHTML = `
        <div class="empty-state">
            <p>أدخل البيانات في النموذج أدناه لحساب مواعيد التفريخ.</p>
        </div>
    `;
}

// --- App Start ---
initializeApp();