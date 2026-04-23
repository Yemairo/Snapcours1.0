export const COURSES = {
  wiskunde: {
    id: 'wiskunde',
    icon: '🧮',
    bg: 'linear-gradient(135deg,#fff7ed,#fed7aa)',
    title: 'Differentiëren H4–H6',
    subject: 'Wiskunde',
    duration: 45,
    progress: 70,
    source: 'eigen',
    chapters: [
      { title: 'Inleiding & Basisconcepten', duration: '8 min' },
      { title: 'Afgeleiden & Rekenregels', duration: '18 min' },
      { title: 'Toepassingen & Oefeningen', duration: '19 min' },
    ],
    summary: [
      {
        title: 'Hoofdstuk 2 — Afgeleiden & Rekenregels',
        intro: 'Differentiëren is het berekenen van de afgeleide van een functie. De afgeleide geeft de momentane verandering (de helling van de raaklijn) aan.',
        points: [
          "De machtsregel: als f(x) = xⁿ, dan f'(x) = n·xⁿ⁻¹",
          "De somregel: [f(x) + g(x)]' = f'(x) + g'(x)",
          "De productregel: [f·g]' = f'·g + f·g'",
          'De kettingregel gebruik je bij samengestelde functies',
          'De afgeleide van eˣ is altijd eˣ zelf',
        ],
      },
      {
        title: 'Hoofdstuk 3 — Toepassingen',
        intro: 'De afgeleide heeft veel praktische toepassingen: je kunt er extrema mee bepalen en aantonen of een functie stijgend of dalend is.',
        points: [
          "Maximum of minimum: f'(x) = 0 en teken verandert",
          "Stijgend als f'(x) > 0, dalend als f'(x) < 0",
          "Buigpunt: f''(x) = 0 en teken van f'' verandert",
        ],
      },
    ],
    quiz: [
      {
        question: 'Wat is de afgeleide van f(x) = 3x⁴ + 2x² − 7?',
        options: ['A. 12x² + 4', 'B. 12x³ + 4x', 'C. 3x³ + 2x', 'D. 4x⁴ + 2x'],
        correct: 1,
        feedback: {
          good: '✅ Goed! De machtsregel geeft: 4·3·x³ + 2·2·x = 12x³ + 4x. De constante −7 valt weg.',
          bad: '❌ Pas de machtsregel toe: breng de exponent naar voren en verminder hem met 1.',
        },
      },
      {
        question: "Als f'(x) > 0 op interval [a,b], wat geldt er dan voor f?",
        options: ['A. f is dalend', 'B. f is stijgend', 'C. f heeft een maximum', 'D. f is constant'],
        correct: 1,
        feedback: {
          good: '✅ Precies! Een positieve afgeleide betekent dat de functie stijgend is.',
          bad: "❌ Als f'(x) > 0 stijgt de functie — de helling is positief.",
        },
      },
    ],
    videoTitle: 'Differentiëren in 3 minuten uitgelegd',
    videoDesc: 'Een AI-avatar legt de kernconcepten van dit hoofdstuk stap voor stap uit.',
    videoDuration: '2:47',
  },
  geschiedenis: {
    id: 'geschiedenis',
    icon: '🏛️',
    bg: 'linear-gradient(135deg,#ecfdf5,#a7f3d0)',
    title: 'WO2 — Volledige samenvatting',
    subject: 'Geschiedenis',
    duration: 60,
    progress: 30,
    source: 'marketplace',
    chapters: [
      { title: 'Aanloop naar de oorlog', duration: '15 min' },
      { title: 'De bezetting van Europa', duration: '25 min' },
      { title: 'Bevrijding & nasleep', duration: '20 min' },
    ],
    summary: [
      {
        title: 'Hoofdstuk 1 — Aanloop naar de oorlog',
        intro: 'Na de Eerste Wereldoorlog leidde het Verdrag van Versailles tot grote ontevredenheid in Duitsland. De economische crisis en de opkomst van het nationaal-socialisme creëerden de voedingsbodem voor WO2.',
        points: [
          'Verdrag van Versailles (1919) legde zware straffen op aan Duitsland',
          'Hitler kwam in 1933 aan de macht als Rijkskanselier',
          'Anschluss van Oostenrijk in 1938',
          'Inval in Polen op 1 september 1939 startte officieel de oorlog',
          'Engeland en Frankrijk verklaarden Duitsland de oorlog op 3 september',
        ],
      },
      {
        title: 'Hoofdstuk 2 — De bezetting',
        intro: 'Duitsland veroverde in rap tempo grote delen van Europa. Nederland capituleerde op 15 mei 1940 na de bombardementen op Rotterdam.',
        points: [
          'Nederland bezet van mei 1940 tot mei 1945',
          'Jodenvervolging en deportaties naar concentratiekampen',
          'NSB collaboreerde met de bezetter',
          'D-Day: 6 juni 1944 — geallieerde landing in Normandië',
        ],
      },
    ],
    quiz: [
      {
        question: 'Wanneer viel Duitsland Polen binnen?',
        options: ['A. 1 sept. 1938', 'B. 3 sept. 1939', 'C. 1 sept. 1939', 'D. 10 mei 1940'],
        correct: 2,
        feedback: {
          good: '✅ Correct! Op 1 september 1939 viel Duitsland Polen binnen.',
          bad: '❌ Duitsland viel Polen binnen op 1 september 1939.',
        },
      },
      {
        question: 'Wanneer capituleerde Nederland?',
        options: ['A. 1 mei 1940', 'B. 10 mei 1940', 'C. 15 mei 1940', 'D. 5 juni 1940'],
        correct: 2,
        feedback: {
          good: '✅ Goed! Na het bombardement op Rotterdam capituleerde Nederland op 15 mei 1940.',
          bad: '❌ Nederland capituleerde op 15 mei 1940.',
        },
      },
    ],
    videoTitle: 'WO2 in 3 minuten samengevat',
    videoDesc: 'Van de opkomst van Hitler tot de capitulatie van Duitsland — compact uitgelegd.',
    videoDuration: '3:22',
  },
  biologie: {
    id: 'biologie',
    icon: '🧬',
    bg: 'linear-gradient(135deg,#eff6ff,#bfdbfe)',
    title: 'Genetica — DNA & RNA',
    subject: 'Biologie',
    duration: 30,
    progress: 100,
    source: 'marketplace',
    chapters: [
      { title: 'DNA structuur & functies', duration: '10 min' },
      { title: 'RNA & Eiwitsynthese', duration: '12 min' },
      { title: 'Erfelijkheid & Mutaties', duration: '8 min' },
    ],
    summary: [
      {
        title: 'Hoofdstuk 1 — DNA structuur',
        intro: 'DNA is de drager van genetische informatie. Het bestaat uit een dubbele helix van nucleotiden opgebouwd uit een suiker, fosfaatgroep en stikstofbase.',
        points: [
          'Vier basen: Adenine (A), Thymine (T), Guanine (G), Cytosine (C)',
          'Basenparing: A-T en G-C (complementair)',
          'DNA bevindt zich in de celkern',
          'Menselijk genoom bevat circa 3 miljard basenparen',
        ],
      },
      {
        title: 'Hoofdstuk 2 — Eiwitsynthese',
        intro: 'Genetische informatie in DNA wordt via RNA omgezet naar eiwitten via transcriptie en translatie.',
        points: [
          'Transcriptie: DNA → mRNA in de celkern',
          'mRNA verlaat de celkern naar het cytoplasma',
          'Translatie: ribosoom leest mRNA en koppelt aminozuren',
          'Elk codon (3 basen) codeert voor 1 aminozuur',
        ],
      },
    ],
    quiz: [
      {
        question: 'Welke basenparing is correct bij DNA?',
        options: ['A. A-G en T-C', 'B. A-C en T-G', 'C. A-T en G-C', 'D. A-U en G-C'],
        correct: 2,
        feedback: {
          good: '✅ Correct! Adenine paart met Thymine en Guanine paart met Cytosine.',
          bad: '❌ De juiste paring is A-T en G-C.',
        },
      },
      {
        question: 'Hoe heet het proces waarbij DNA wordt omgezet naar mRNA?',
        options: ['A. Translatie', 'B. Replicatie', 'C. Transcriptie', 'D. Mutatie'],
        correct: 2,
        feedback: {
          good: '✅ Precies! Transcriptie is het proces waarbij DNA als mal dient voor de aanmaak van mRNA.',
          bad: '❌ Het antwoord is transcriptie. Translatie is de vertaling van mRNA naar eiwit.',
        },
      },
    ],
    videoTitle: 'DNA naar eiwit in 2 minuten',
    videoDesc: 'Van transcriptie tot translatie — de complete eiwitaanmaak stap voor stap uitgelegd.',
    videoDuration: '2:15',
  },
  economie: {
    id: 'economie',
    icon: '💹',
    bg: 'linear-gradient(135deg,#fefce8,#fde68a)',
    title: 'Macro-economie — Vraag & Aanbod',
    subject: 'Economie',
    duration: 20,
    progress: 0,
    source: 'marketplace',
    chapters: [
      { title: 'Vraag & vraagelasticiteit', duration: '8 min' },
      { title: 'Aanbod & marktevenwicht', duration: '7 min' },
      { title: 'Marktfalen & overheid', duration: '5 min' },
    ],
    summary: [
      {
        title: 'Hoofdstuk 1 — Vraag',
        intro: 'De vraag naar een product hangt af van de prijs. Bij een hogere prijs daalt de gevraagde hoeveelheid — de wet van de vraag.',
        points: [
          'Vraaglijn loopt van linksboven naar rechtsonder',
          'Prijselasticiteit = % verandering hoeveelheid / % verandering prijs',
          'Elastisch: kleine prijsverandering → grote vraagverandering',
          'Inelastisch: prijsverandering heeft weinig effect op vraag',
        ],
      },
      {
        title: 'Hoofdstuk 2 — Aanbod & Evenwicht',
        intro: 'Het aanbod stijgt bij hogere prijzen. Waar vraag en aanbod snijden ontstaat het marktevenwicht.',
        points: [
          'Aanbodlijn loopt van linksonder naar rechtsboven',
          'Evenwicht: gevraagde = aangeboden hoeveelheid',
          'Tekort: vraag > aanbod → prijs stijgt',
          'Surplus: aanbod > vraag → prijs daalt',
        ],
      },
    ],
    quiz: [
      {
        question: 'Wat beschrijft de "wet van de vraag"?',
        options: ['A. Hogere prijs → meer vraag', 'B. Hogere prijs → minder vraag', 'C. Meer aanbod → hogere prijs', 'D. Meer vraag → lagere prijs'],
        correct: 1,
        feedback: {
          good: '✅ Correct! Bij een hogere prijs daalt de gevraagde hoeveelheid.',
          bad: '❌ De wet van de vraag: hoe hoger de prijs, hoe lager de gevraagde hoeveelheid.',
        },
      },
      {
        question: 'Wanneer ontstaat een tekort op een markt?',
        options: ['A. Aanbod > vraag', 'B. Prijs is te hoog', 'C. Vraag > aanbod', 'D. Markt is in evenwicht'],
        correct: 2,
        feedback: {
          good: '✅ Goed! Als vraag groter is dan aanbod, is er een tekort en stijgt de prijs.',
          bad: '❌ Een tekort ontstaat als de vraag groter is dan het aanbod.',
        },
      },
    ],
    videoTitle: 'Vraag en aanbod in 2 minuten',
    videoDesc: 'Hoe werkt een markt? Wat bepaalt de prijs? Uitgelegd met duidelijke voorbeelden.',
    videoDuration: '1:55',
  },
}
