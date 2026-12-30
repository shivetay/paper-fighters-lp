// Strona wyzwania /c/<kod> (ADR 0029 w repo gry): widzi ją ktoś, komu link nie otworzył się w grze.
// Jeden plik dla wszystkich kodów; kod wpisuje z adresu static/challenge.js. O autorze nic tu nie wiadomo.

const STORE = 'https://play.google.com/store/apps/details?id=com.papersquare.paper_square_fighters';

export const challenge = {
  title: 'You’ve been challenged · Paper Square Fighters',
  description: 'A 1v1 duel on graph paper. 40 seconds, one tap at the right moment.',
  body: `
<article class="challenge">
<h1>You’ve been challenged</h1>
<p class="lead">A duel on graph paper. 40 seconds, one tap at the right moment.</p>
<div id="invite" hidden>
<p class="label">Your code</p>
<p class="code" id="code"></p>
</div>
<p id="broken" hidden>This link has no valid code. Ask your friend to send it again.</p>
<a class="store" href="${STORE}">Get it on Google Play</a>
<h2>How to play</h2>
<ol>
<li>Install the game.</li>
<li>Open your friend’s link again.</li>
<li>If the game doesn’t open, start it, tap “Challenge a friend” and type the code.</li>
</ol>
<p class="meta">The link works for 24 hours. The game is on Android for now.</p>
<section lang="pl">
<h2>Po polsku</h2>
<p>Zainstaluj grę z Google Play i otwórz link od znajomego jeszcze raz. Jeśli gra się nie otworzy, uruchom ją, wybierz „Challenge a friend” i wpisz kod. Link działa 24 godziny. Na razie gra jest tylko na Androida.</p>
</section>
</article>`,
};
