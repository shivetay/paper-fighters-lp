// Strona główna. Plansza ma prawdziwy rozmiar z gry (13×18), a próbny tap prawdziwe progi ocen.

const COLS = 13;
const ROWS = 18;
const CELL = 20;

/** Kratka zamalowana długopisem: jedna kreska zygzakiem, lekko nierówna. `n` to numer kratki, więc rysunek jest stały. */
function scribble(col, row, n) {
  const wobble = (k) => ((n * 37 + k * 53) % 7) / 2 - 1.5;
  const x = col * CELL;
  const y = row * CELL;
  const points = [[2, 7], [8, 2], [2, 15], [16, 2], [6, 18], [18, 6], [13, 18], [18, 13]];
  return `M${points.map(([px, py], k) => `${x + px + wobble(k)} ${y + py + wobble(k + 3)}`).join('L')}`;
}

/** Teren: pełne rzędy od bazy i piramida z czubkiem, jak po wygranym Momencie. */
function territory(fromBottom, fullRows, peakRow, peakCol) {
  const paths = [];
  for (let depth = 0; depth <= peakRow; depth++) {
    for (let col = 0; col < COLS; col++) {
      const isBase = depth === 0 && col === (COLS - 1) / 2;
      if (isBase || (depth >= fullRows && depth + Math.abs(col - peakCol) > peakRow)) continue;
      const row = fromBottom ? ROWS - 1 - depth : depth;
      paths.push(scribble(col, row, row * COLS + col));
    }
  }
  return paths.join('');
}

function board(label) {
  const w = COLS * CELL;
  const h = ROWS * CELL;
  let grid = '';
  for (let c = 0; c <= COLS; c++) grid += `M${c * CELL} 0V${h}`;
  for (let r = 0; r <= ROWS; r++) grid += `M0 ${r * CELL}H${w}`;
  const baseX = ((COLS - 1) / 2) * CELL + 2;
  return `<svg class="board" viewBox="-2 -2 ${w + 4} ${h + 4}" role="img" aria-label="${label}">
<path class="grid" d="${grid}"/>
<path class="red" d="${territory(false, 3, 6, 4)}"/>
<path class="blue" d="${territory(true, 4, 9, 7)}"/>
<rect class="base-red" x="${baseX}" y="2" width="16" height="16"/>
<rect class="base-blue" x="${baseX}" y="${h - 18}" width="16" height="16"/>
</svg>`;
}

const text = {
  en: {
    title: 'Paper Square Fighters: a 1v1 duel on graph paper',
    description: 'Flood your opponent’s base on a sheet of graph paper. One precise tap at the right moment decides. Matches take about 40 seconds.',
    h1: 'A duel on graph&nbsp;paper',
    lead: 'Your squares grow on their own. When the ring closes, you get one tap. Time it better than your opponent and push them back to their base.',
    status: 'In testing. Coming to Google Play.',
    boardLabel: 'A sheet of graph paper with blue squares pushing up from the bottom and red squares from the top',
    tryTitle: 'Try one tap',
    tryText: 'Start the ring and hit TAP when it touches the button.',
    start: 'Start the ring',
    tap: 'TAP',
    grades: { perfect: 'PERFECT!', good: 'GOOD', ok: 'OK', miss: 'MISS', early: 'TOO EARLY' },
    off: '{ms} ms off',
    modesTitle: 'Two ways to play',
    moment: ['Moment', 'One tap at a time. Every few seconds a ring closes in and the better timing takes the squares.'],
    frenzy: ['Frenzy', 'No waiting. Every tap paints a square, and the faster finger wins.'],
    fairTitle: 'Only your timing counts',
    fair: 'No upgrades and no power-ups. Nothing you can buy makes you stronger in a match. The server judges every tap.',
    groupTitle: 'Play with friends',
    group: 'Start a group, share its code and see who leads. You can also run a tournament.',
  },
  pl: {
    title: 'Paper Square Fighters: pojedynek 1 na 1 na kartce w kratkę',
    description: 'Zalej bazę rywala na kartce w kratkę. Decyduje jeden celny tap we właściwej chwili. Mecz trwa około 40 sekund.',
    h1: 'Pojedynek na kartce w&nbsp;kratkę',
    lead: 'Twoje kratki rosną same. Gdy okrąg się zaciska, masz jeden tap. Traf lepiej niż rywal i zepchnij go do jego bazy.',
    status: 'Trwają testy. Wkrótce w Google Play.',
    boardLabel: 'Kartka w kratkę: niebieskie kratki idą od dołu, a czerwone od góry',
    tryTitle: 'Sprawdź jeden tap',
    tryText: 'Uruchom okrąg i naciśnij TAP, gdy dotknie przycisku.',
    start: 'Uruchom okrąg',
    tap: 'TAP',
    grades: { perfect: 'PERFECT!', good: 'GOOD', ok: 'OK', miss: 'MISS', early: 'TOO EARLY' },
    off: 'odchylenie: {ms} ms',
    modesTitle: 'Dwa tryby gry',
    moment: ['Moment', 'Jeden tap naraz. Co kilka sekund okrąg się zaciska, a kratki bierze ten, kto trafi lepiej.'],
    frenzy: ['Szał', 'Bez czekania. Każdy tap zamalowuje kratkę, a wygrywa szybszy palec.'],
    fairTitle: 'Liczy się tylko wyczucie',
    fair: 'Bez ulepszeń i power-upów. Nic, co można kupić, nie wzmacnia Cię w meczu. Każdy tap ocenia serwer.',
    groupTitle: 'Graj ze znajomymi',
    group: 'Załóż grupę, podaj znajomym kod i sprawdź, kto prowadzi. Możesz też zrobić turniej.',
  },
};

export function home(lang) {
  const t = text[lang];
  return {
    title: t.title,
    description: t.description,
    body: `
<section class="hero">
<div>
<h1>${t.h1}</h1>
<p class="lead">${t.lead}</p>
<p class="status">${t.status}</p>
</div>
${board(t.boardLabel)}
</section>

<section class="try" data-grades='${JSON.stringify(t.grades)}' data-off="${t.off}">
<div>
<h2>${t.tryTitle}</h2>
<p>${t.tryText}</p>
<button type="button" class="start" id="start">${t.start}</button>
<p class="result" id="result" role="status"></p>
</div>
<div class="target"><span class="ring" id="ring" aria-hidden="true"></span><button type="button" class="tap" id="tap" disabled>${t.tap}</button></div>
</section>

<section>
<h2>${t.modesTitle}</h2>
<div class="pair">
<div><h3 class="ink-blue">${t.moment[0]}</h3><p>${t.moment[1]}</p></div>
<div><h3 class="ink-red">${t.frenzy[0]}</h3><p>${t.frenzy[1]}</p></div>
</div>
</section>

<section class="pair">
<div><h2>${t.fairTitle}</h2><p>${t.fair}</p></div>
<div><h2>${t.groupTitle}</h2><p>${t.group}</p></div>
</section>`,
  };
}
