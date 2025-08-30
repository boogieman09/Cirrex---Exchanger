const backBtn = document.getElementById('bkBtn');
const amountInput = document.querySelector(".amount input");
const fromSelect = document.querySelector("#from select");
const toSelect = document.querySelector("#to select");
const exchangeMsg = document.querySelector(".exghanceMsg");
const getBtn = document.getElementById("getBtn");
const swapBtn = document.querySelector(".swapIcon");

backBtn.addEventListener("click", (e) => {
    if (e.type === "click") {
        window.location.href = "/index.html"
    }
});

/* popular currencies */

const currencies = ["AED", "AUD", "CAD", "CHF", "DKK", "EGP", "EUR", "GBP", "JPY", "KWD", "QAR", "SAR", "SEK", "USD" ];

/* Fill select options */

currencies.forEach(currency => {
  let opt1 = document.createElement("option");
  let opt2 = document.createElement("option");
  opt1.value = opt2.value = currency;
  opt1.textContent = opt2.textContent = currency;
  fromSelect.appendChild(opt1);
  toSelect.appendChild(opt2);
});

/* Default values */

fromSelect.value = "EGP";
toSelect.value = "USD";

/* Handle exchange */

getBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  let amount = parseFloat(amountInput.value);
  let from = fromSelect.value;
  let to = toSelect.value;
  if (isNaN(amount) || amount <= 0) {
    exchangeMsg.textContent = "Please enter a valid amount!";
    return;
  }

  /* Fetch live rate */

    try {
      const url = `https://v6.exchangerate-api.com/v6/7db55d1fe5f10132e4883670/latest/${from}`;
      const res = await fetch(url);
      const data = await res.json();
    
      if (data.conversion_rates && data.conversion_rates[to]) {
        let rate = data.conversion_rates[to];
        let result = amount * rate;
        exchangeMsg.textContent = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
      } else {
        exchangeMsg.textContent = "Error exchange rate.";
      }
    } catch (error) {
      exchangeMsg.textContent = "Network error, try again later.";
    }
});

swapBtn.addEventListener("click", () => {
  let temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
});