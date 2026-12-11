# Vianočná misia

Samostatná mobilná webová aplikácia pre vianočnú hru. Projekt je oddelený od ostatných aplikácií v repozitári.

## Vývoj

```sh
cd mission
npm install
npm run dev
```

## Kontrola

```sh
npm test
npm run lint
npm run build
npm run preview
```

## Úprava obsahu

Celý provizórny text, odpovede a miesto odhalenia upravte v `src/config/treasureHunt.ts`. Text finálneho miesta nájdete v položke `reveal.location`; aktualizujte ho až po overení bezpečného a pohodlného umiestnenia.

## Stav a nasadenie

- Stav je uložený lokálne pod verziovaným kľúčom `christmas-hunt-v1`.
- Refresh zachováva fázu, aktuálnu úlohu, spätnú väzbu aj odhalenie.
- Poškodený alebo nedostupný localStorage sa vráti do pamäťového režimu.
- Projekt nepoužíva backend, analytiku, sledovanie ani externé API volania.
- Pri nasadení na podadresár zvoľte správnu hodnotu `base` vo `vite.config.ts`.

Nasadenie sa nevykonáva automaticky.
