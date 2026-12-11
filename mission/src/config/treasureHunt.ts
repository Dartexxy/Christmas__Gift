import type { TreasureHuntConfig } from '../domain/challenge'

export const treasureHuntConfig: TreasureHuntConfig = {
  storageVersion: 1,
  welcome: {
	title: 'Vianočná misia 🎄',
	greeting: 'Ahoj, Ňufinka moja! 🥰',
	paragraphs: [
	  'Ježiško si pre teba pripravil malé prekvapenie. Ale aby si sa k nemu dostala, budeš musieť najprv zvládnuť pár úloh 😛',
	  'Neboj sa, nič také, čo by si nezvládla ❤️',
	],
	button: 'Ideme na to!',
  },
  challenges: [
	{
	  id: 'shared-memory',
	  kind: 'choice',
	  title: 'Trochu nostalgie 😊',
	  question: 'Čo bola prvá hra, ktorú sme si spolu zahrali?',
	  options: [
		{ id: 'uno', label: 'UNO' },
		{ id: 'zolik', label: 'Žolík' },
		{ id: 'kusreci', label: 'Na kus reči: Gen Z' },
		{ id: 'chess', label: 'Šach' },
	  ],
	  correctOptionId: 'kusreci',
	  success: 'Správne! 😛',
	},
	{
	  id: 'locomotives',
	  kind: 'choice',
	  title: 'Bez vláčikov by to nešlo 🚂',
	  question: 'Ktorý rušeň je známy pod prezývkou Gorila?',
	  options: [
		{ id: '751', label: '751' },
		{ id: '350', label: '350' },
		{ id: '240', label: '240' },
		{ id: '193', label: '193' },
	  ],
	  correctOptionId: '350',
	  success: 'Toto bola pre teba asi až príliš jednoduchá otázka 😄',
	},
	{
	  id: 'english',
	  kind: 'choice',
	  title: 'English teacher in the making 🍵',
	  question: 'Complete the sentence: If I could choose anyone in the world, I ___ still choose you.',
	  options: [
		{ id: 'will', label: 'will' },
		{ id: 'would', label: 'would' },
		{ id: 'had', label: 'had' },
		{ id: 'am', label: 'am' },
	  ],
	  correctOptionId: 'would',
	  success: 'Výborne, pani učiteľka! 🥰',
	},
	{
	  id: 'relationship-humour',
	  kind: 'choice',
	  title: 'Závažná otázka 🤔',
	  question: 'Čo sa stane, keď povieš frajerovi, že ho ľúbiš viac?',
	  options: [
		{ id: 'defeat', label: 'Uzná porážku' },
		{ id: 'tie', label: 'Dohodnete sa na remíze' },
		{ id: 'courtroom', label: 'Začne sa ďalšie kolo súdneho sporu' },
		{ id: 'quiet', label: 'Bude rešpektovať tvoj názor, ale ticho nesúhlasiť' },
	  ],
	  correctOptionId: 'courtroom',
	  success: 'Presne tak, lebo ťa ľúbi viac, aj keď si to nepriznáš 😘',
	},
	{
	  id: 'kiss',
	  kind: 'interaction',
	  title: 'Posledná úloha ❤️',
	  body: 'Daj svojmu frajerovi pusu 😛',
	  actions: [
		{ id: 'done', label: 'Splnené 🥰' },
	  ],
	  success: 'A teraz už len posledné prekvapenie...',
	},
  ],
  reveal: {
	title: 'Misia splnená! 🥳❤️',
	paragraphs: [
	  'Zvládla si všetky úlohy a teraz je čas na tvoje prekvapenie 🥰',
	  'A vieš, čo je na tom najlepšie? Celý čas ho máš bližšie, než si myslíš 😛',
	],
	location: 'Pozri sa pod sedačku, na ktorej celý deň sedíš 🎁',
	closing: 'Veselé predčasné Vianoce, Ňufinka moja. Ľúbim Ťa! ❤️',
  },
}
