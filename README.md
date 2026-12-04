# Data4Me — Data, Airtime & Digital Top-up

**Repository:** Main Data4Me product website  
**Purpose:** Buy mobile data, airtime, and related digital services in Nigeria (and supported networks).

---

## What Data4Me does

- **Buy data** — VTU / data plans for major networks (e.g. MTN, Glo, Airtel, 9mobile)  
- **Buy airtime** — instant top-up  
- **See live / listed prices** — current plan prices on the storefront  
- **Order history** — track purchases and status  
- **Wallet / payment** — fund and pay for orders (provider-dependent)  

> This is the **main production Data4Me project**. Do not confuse it with old “data-for-you-prime” remixes (removed).

---

## How users use it

1. Open the website / app storefront.  
2. Choose **Data** or **Airtime**.  
3. Select network, plan or amount, and phone number.  
4. Pay with the available method.  
5. Delivery is processed by the connected VTU / API provider; status updates in the account area.

---

## Admin / operations

- Manage plans, prices, and availability  
- View orders and fulfilment status  
- Configure payment and provider keys via secure environment variables (never commit secrets)

---

## Tech notes

- Frontend + backend connected to your hosted database (e.g. Supabase / Lovable Cloud)  
- Deploy on your configured host (Vercel or other)  

Keep provider API keys and payment secrets in the host’s environment — not in public README or client code.
