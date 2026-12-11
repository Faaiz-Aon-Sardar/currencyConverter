let selects = document.querySelectorAll(".country");
for (const select of selects) {
  for (const code in countryName) {
    select.add(new Option(countryName[code], code)); // text, value
  }
}

async function getRate() {
  let from = document.querySelector("#fromCountry").value;
  let to = document.querySelector("#toCountry").value;

  let fromImg = document.querySelector("#fromImg");
  let toImg = document.querySelector("#toImg");

  fromImg.src = `https://flagsapi.com/${countryList[from]}/flat/64.png`
  toImg.src = `https://flagsapi.com/${countryList[to]}/flat/64.png`

  const URL = `https://api.frankfurter.dev/v2/rate/${from}/${to}`;

  let responce = await fetch(URL);
  const data = await responce.json();

  let amount = document.querySelector("#currFrom").value;
  spanBox = document.querySelector(".toAmount")
  spanBox.innerHTML = data.rate * amount;
}

const btn = document.querySelector(".btn")
btn.addEventListener("click", getRate);