# Global Currency Converter

A browser-based currency converter built with HTML, CSS, and vanilla
JavaScript. It loads currency choices and the latest available exchange rates
from the Frankfurter API, lets users enter an amount and select source and
target currencies, and can swap the selected currencies.

## Run locally

No package installation or API key is required. Internet access is needed for
the exchange-rate API and externally hosted font/background assets.

From the repository directory, start Python's simple local web server:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a browser. The converter validates that the
amount is positive and that the source and target currencies differ. Exchange
rates can be unavailable if the upstream service is offline or does not
provide a requested currency.

## Files

- `index.html` — converter form and result area.
- `style.css` — responsive visual design.
- `script.js` — currency list loading, conversion requests, validation, and
  swap behavior.

Rates are fetched when the user requests a conversion; this demo does not
provide financial advice or guarantee a rate for a completed transaction.
