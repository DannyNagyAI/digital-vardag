# Digital Vardag

Öva först. Gör det på riktigt sedan. https://digital-vardag.vercel.app/

- `webb/`: den färdiga sidan. Vercel publicerar den här mappen som den är.
- `src/lektioner.jsx` och `src/lektioner.css`: alla tio lektionerna, Karin, välkomsten och utseendet.
- `src/voice.json`: vilken text som hör till vilken ljudfil i `webb/rost/`.
- `src/original/`: den ursprungliga byggda appen från 23 december 2026.
- `src/patch.py`: bygger `webb/` av originalet och lektionerna.

En push till `main` publicerar sidan.

Bygg om: lägg en kopia av `webb/rost/` i `src/rost/`, gå till `src/` och kör
`python3 patch.py original ../webb`. Det kräver Python och Node.
