# Dermatina M&J – Shopify tema

Shopify tema za prodavnicu Dermatina M&J (Solun, Grčka), zasnovana na [Shopify Dawn](https://github.com/Shopify/dawn) **v16.2.0**.

- Grana `main` je ona koju treba povezati u Shopify-ju: **Online Store → Themes → Add theme → Connect from GitHub**.
- Veza je dvosmerna: push na `main` menja temu, a izmene iz theme editora Shopify commit-uje nazad. Pre lokalnog rada uradi `git pull`.
- Jezici: grčki je osnovni (`/`), engleski drugi (`/en`). Tekstovi u `templates/*.json` i `sections/*-group.json` su na grčkom; engleski prevodi se čuvaju u Shopify-ju i vezani su za ID teme, ne za repo.
- Pop-up za newsletter je u `sections/dm-newsletter-popup.liquid`, a uključuje se i menja u theme editoru, u footer grupi. Kod za popust mora da postoji u Shopify admin → Discounts.

Licenca za Dawn: `LICENSE.md`.
