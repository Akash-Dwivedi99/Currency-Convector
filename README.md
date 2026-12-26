Currency Converter
A simple currency converter built with HTML, CSS, and JavaScript. It fetches exchange rates from the Currency API and displays country flags with each currency.
Features
- Convert between supported currencies
- Select source and target currencies
- Display the matching country flag
- Fetch the latest available exchange rate
- Use a fallback API URL if the primary URL is unavailable
Project Files
.
├── index.html
├── index.css
├── codes.js
└── app.js
Getting Started
1. Download or clone this project.
2. Make sure all four files are in the same folder.
3. Open index.html in a browser.
The HTML should load the scripts in this order:
<script src="codes.js"></script>
<script src="app.js"></script>
Usage
1. Enter an amount.
2. Choose the currency to convert from.
3. Choose the currency to convert to.
4. Select Get Exchange Rate to view the result.
The converter also updates the displayed rate when you change either currency.
APIs and Assets
- Exchange rates: Currency API
- Flag images: FlagsAPI
Exchange rates are updated by the API provider and may not represent live market prices. Some older currencies listed in codes.js may not have a current rate.
Troubleshooting
- The rate does not load: Check your internet connection and try again.
- A currency is unavailable: Choose another currency; some codes may not be supported by the API.
- The flag is missing: Check that the currency’s country code in codes.js is valid.