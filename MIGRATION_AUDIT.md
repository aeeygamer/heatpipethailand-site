# MIGRATION_AUDIT.md — Phase 1 Crawl & Inventory Report
**Source Website:** `https://www.heatpipethailand.org/` (Google Sites)  
**Target Project Directory:** `C:\Users\User\.gemini\antigravity\scratch\heatpipethailand-next`  
**Localized Images Directory:** `/public/images/` (132 unique files, 0 hotlinks)  
**Audit Date:** 25 December 2026

> Full interactive review copy is mirrored in the conversation artifact `MIGRATION_AUDIT.md`.

## Summary
- **19 URLs crawled:** 18 live (`200 OK`), 1 broken (`404` at `/high-school-stiswb`).
- **132 unique images downloaded locally** into `/public/images/` (`0` failed downloads), including carousel slides and section backgrounds.
- **40 external URLs live-checked:** 34 working (`200`), 2 broken (`http://www.heatpipethailand.com` ENOTFOUND; `https://easychair.org/my2/conference?conf=hsstiswb2026` 404), 2 slow/timeout (`rericjournal.ait.ac.th`, `taogarden.com.tw`), 2 Google Sign-In forms (`401` due to file upload fields).
- **1 embedded iframe found:** Google Maps on `/contact-us` (`18.799431, 98.986372`).
- **2 placeholder pages:** `/membership` and `/sakura-program` contain only `"ANNOUNCING SOON"` (`coming-soon-banner.jpg`).
- **Duplicates spotted:** `Dr. Thanad Katpraidt` duplicated in STISWB Local Committee; `STISWB X` duplicated on Proceedings; `STISWB XVI (2024)` button mislabeled `"STISWB XVII Proceeding"`.
- **Naming/typo fixes documented:** `Lastest News`, `Conferenc Flyer`, `Template downoad`, `STSIWB IV`, committee spelling mismatches (`Piyanun`/`Piyanan`, `Thanat Kadpradit`/`Thanad Katpraidt`, `Nat Thichayapong`/`Nat Thuchayapong`, `Nattarat Chutwiboonkun`/`Chatwiboonkun`/`Chutwibunkul`), and association name variants.
