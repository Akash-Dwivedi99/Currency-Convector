Project README
1. Project Overview
Currency Converter is a simple web application built using HTML, CSS, and JavaScript. It allows users to convert an amount from one currency to another.

Users can enter an amount, select the source and target currencies, and view the converted result. Country flags are displayed alongside the currency selectors for easy identification.

Exchange rates are fetched using the Currency API, with a fallback API host.
2. Project Structure
- index.html – Defines the structure of the web page.
- index.css – Handles layout, styling, colours, and appearance.
- codes.js – Contains the currency-to-country code mapping.
- app.js – Handles dropdowns, flag updates, and exchange-rate conversion logic.
3. Getting Started
1. Place all four project files in the same folder.
2. Open index.html and include the JavaScript files in the following order:
<script src="codes.js"></script>
<script src="app.js"></script>
3. Save the file.
4. Open index.html in a web browser.
Note: An active internet connection is required to fetch exchange rates and flag images.
4. How to Use
1. Enter the amount you want to convert.
2. Select the source currency.
3. Select the target currency.
4. Click Get Exchange Rate to view the converted amount.
5. The result also updates when either currency selection changes.
5. Data Sources
- Exchange Rates: Currency API
- Country Flags: FlagsAPI
6. Notes and Limitations
- Exchange rates are fetched from an external API and may not represent live market prices.
- Some older currency codes may not have available exchange rates.
- An internet connection is required for API requests.
- If an exchange rate fails to load, check your internet connection or try selecting another currency.
7. Technologies Used
- HTML5
- CSS3
- JavaScript
- Currency API
- FlagsAPI