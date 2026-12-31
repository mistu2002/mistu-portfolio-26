// The slides, loaded by the page in Sanity. deck.js brings them to life.
document.getElementById("deck").innerHTML = `
<main class="stage"><div class="track" id="track">

<section class="slide open" aria-label="Introduction">
  <div class="say">
    <h1>Cards and packaging for Nirva</h1>
    <p>Nirva is a gut health programme. I designed a deck of thirty short practices for breathing, anxiety, rest and self-love, and the labels for its three Trinity Essentials remedies.</p>
    <button class="big" type="button" data-go="1">Open the deck</button>
  </div>
  <div class="show"><div class="fan" id="fan"></div>
    <div class="shelf"><img src="/experiences/nirva-cards/assets/cut-pearl.webp" alt="Pearl Shield jar"><img src="/experiences/nirva-cards/assets/cut-glow.webp" alt="Revive &amp; Glow dropper bottle"><img src="/experiences/nirva-cards/assets/cut-deep.webp" alt="Deep Recovery jar"></div></div>
</section>

<section class="slide cards" id="cards" aria-label="Shuffle the deck">
  <div class="say">
    <h2>Shuffle the deck, then pick a colour</h2>
    <p id="said" aria-live="polite">Every colour is a different kind of practice.</p>
    <div class="sets" id="sets" role="group" aria-label="Pick a card by kind"></div>
  </div>
  <div class="table" id="table"></div>
  <button class="big" id="shuffle" type="button">Shuffle</button>
</section>

<section class="slide sides" aria-label="Both sides of the cards">
  <div class="spread" id="spread"></div>
  <div class="say"><h2>The front shows you. The back walks you through it.</h2><p>Turn a card over for when to use it, what to do and how it helps. The illustrations were made with Nano Banana Pro, then edited into one matching set.</p></div>
</section>

<section class="slide spin" id="spin" aria-label="Trinity Essentials packaging in 3D">
  <img class="still" src="/experiences/nirva-cards/assets/three.webp" alt="Pearl Shield, Revive &amp; Glow and Deep Recovery side by side" hidden>
  <canvas id="gl" role="img" aria-label="Three packs turning: the Pearl Shield jar, the Revive &amp; Glow dropper bottle and the Deep Recovery jar. Drag to turn them, tap one to bring it closer."></canvas>
  <h2>Three remedies, labelled all the way round</h2>
  <p id="hint">Drag to turn. Tap one to bring it closer.</p>
</section>

<section class="slide real" aria-label="The finished packs">
  <h2>Trinity Essentials, on the table</h2>
  <img class="main" src="/experiences/nirva-cards/assets/table.webp" alt="The three finished packs on a wooden table with roots, seeds and flowers">
  <img src="/experiences/nirva-cards/assets/pearl.webp" alt="Pearl Shield jar seen from above"><img class="low" src="/experiences/nirva-cards/assets/glow.webp" alt="Revive &amp; Glow dropper bottle held in two hands">
</section>

<section class="slide close" aria-label="The end">
  <div class="say"><h2>That’s the whole set</h2><p>Thirty two-sided cards and three labels for Nirva, designed by Suchismita Das.</p><button class="big" type="button" data-go="0">Start again</button></div>
  <div class="row" id="row"></div>
  <div class="shelf"><img src="/experiences/nirva-cards/assets/cut-pearl.webp" alt=""><img src="/experiences/nirva-cards/assets/cut-glow.webp" alt=""><img src="/experiences/nirva-cards/assets/cut-deep.webp" alt=""></div>
</section>

</div></main>
<nav class="nav" aria-label="Slides">
  <button class="key" id="prev" aria-label="Previous slide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg></button>
  <div class="where"><span id="where">1 of 6</span><i id="bar"></i></div>
  <button class="key" id="full" aria-label="Full screen" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button>
  <button class="key go" id="next" aria-label="Next slide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg></button>
</nav>
`;
