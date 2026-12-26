const BASE_URLS = [
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies",
  "https://latest.currency-api.pages.dev/v1/currencies"
];

const selects = document.querySelectorAll(".dropdown select");
const fromSelect = document.querySelector(".from select");
const toSelect = document.querySelector(".to select");
const amountInput = document.querySelector(".amount input");
const message = document.querySelector(".msg");
const form = document.querySelector("form");

for (const select of selects) {
  for (const currencyCode in countryList) {
    const option = document.createElement("option");

    option.value = currencyCode;
    option.textContent = currencyCode;

    if (select.name === "from" && currencyCode === "USD") {
      option.selected = true;
    }

    if (select.name === "to" && currencyCode === "INR") {
      option.selected = true;
    }

    select.appendChild(option);
  }

  select.addEventListener("change", () => {
    updateFlag(select);
    updateExchangeRate();
  });
}

function updateFlag(select) {
  const countryCode = countryList[select.value];
  const image = select.parentElement.querySelector("img");

  image.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

async function updateExchangeRate() {
  let amount = Number(amountInput.value);

  if (!Number.isFinite(amount) || amount <= 0) {
    amount = 1;
    amountInput.value = "1";
  }

  const from = fromSelect.value.toLowerCase();
  const to = toSelect.value.toLowerCase();

  if (from === to) {
    message.textContent =
      `${amount} ${from.toUpperCase()} = ${amount.toFixed(2)} ${to.toUpperCase()}`;
    return;
  }

  message.textContent = "Getting exchange rate...";

  try {
    let data;

    for (const baseUrl of BASE_URLS) {
      try {
        const response = await fetch(`${baseUrl}/${from}.json`);

        if (response.ok) {
          data = await response.json();
          break;
        }
      } catch (error) {
        // Try the next URL.
      }
    }

    if (!data || !data[from] || data[from][to] === undefined) {
      throw new Error("Exchange rate not found");
    }

    const convertedAmount = amount * data[from][to];

    message.textContent =
      `${amount} ${from.toUpperCase()} = ${convertedAmount.toFixed(2)} ${to.toUpperCase()}`;
  } catch (error) {
    message.textContent = "Could not get this exchange rate. Try another currency.";
    console.error(error);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  updateExchangeRate();
});

updateFlag(fromSelect);
updateFlag(toSelect);
updateExchangeRate();