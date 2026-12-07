/* ==========================================================
   ALAN TURING PORTFOLIO - SCRIPT.JS
   ========================================================== */

console.log("Script laddat för Alan Turing Portfolio");

document.addEventListener('DOMContentLoaded', () => {
  initQuoteButton();
  initSkillsInteractivity();
  initContactForm();
  initProjectsInteractivity();
  initTimelineInteractivity();
});

/**
 * 1. ACTION: show-quote (index.html)
 * Hämtar citat baserat på data-author och visar i data-js-target="quote-box"
 */
function initQuoteButton() {
  const quoteButton = document.querySelector('[data-js-action="show-quote"]');
  const quoteOutput = document.querySelector('[data-js-target="quote-box"]');

  if (!quoteButton || !quoteOutput) return;

  const quotes = {
    turing: "We can only see a short distance ahead, but we can see plenty there that needs to be done."
  };

  quoteButton.addEventListener('click', () => {
    const author = quoteButton.getAttribute('data-author');
    const quote = quotes[author] || "Ingen information tillgänglig.";
    quoteOutput.textContent = `"${quote}"`;
  });
}

/**
 * Interaktivitet för kompetenstabellen (kompetenser.html)
 */
function initSkillsInteractivity() {
  const tableRows = document.querySelectorAll('.skills-table tbody tr');
  if (tableRows.length === 0) return;

  tableRows.forEach(row => {
    row.style.cursor = 'pointer';
    row.addEventListener('click', () => {
      tableRows.forEach(r => r.classList.remove('is-selected'));
      row.classList.add('is-selected');
    });
  });
}

/**
 * Enkel validering av kontaktformuläret (kontakt.html)
 */
function initContactForm() {
  const contactForm = document.querySelector('.contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (event) => {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    if (!nameInput || !emailInput || !messageInput) return;

    if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
      event.preventDefault();
      alert('Vänligen fyll i alla fält innan du skickar meddelandet.');
    }
  });
}

/**
 * 2. ACTION: explain-model & show-stats (projekt.html)
 * Hanterar projektinteraktioner via data-js-action, data-concept / data-machine
 * och visar resultat i respektive data-js-target.
 */
function initProjectsInteractivity() {
  const explainBtn = document.querySelector('[data-js-action="explain-model"]');
  const explainOutput = document.querySelector('[data-js-target="machine-explanation"]');

  if (explainBtn && explainOutput) {
    explainBtn.addEventListener('click', () => {
      const concept = explainBtn.getAttribute('data-concept');
      if (concept === 'turing-machine') {
        explainOutput.textContent = "Turingmaskinen läser, skriver och flyttar ett band med symboler fram och tillbaka enligt fasta regler – den matematiska grunden för alla moderna datorer.";
      }
    });
  }

  const statsBtn = document.querySelector('[data-js-action="show-stats"]');
  const statsOutput = document.querySelector('[data-js-target="stats-output"]');

  if (statsBtn && statsOutput) {
    statsBtn.addEventListener('click', () => {
      const machine = statsBtn.getAttribute('data-machine');
      if (machine === 'bombe') {
        statsOutput.textContent = "The Bombe kunde testa tusentals kombinationer parallellt och reducerade tiden för att knäcka Enigma-meddelanden från veckor till minuter.";
      }
    });
  }
}

/**
 * Klickbara punkter i tidslinjen (utbildning.html)
 */
function initTimelineInteractivity() {
  const timelineItems = document.querySelectorAll('.timeline-list__item');
  if (timelineItems.length === 0) return;

  timelineItems.forEach(item => {
    item.style.cursor = 'pointer';
    item.title = 'Klicka för att markera';

    item.addEventListener('click', () => {
      timelineItems.forEach(i => i.classList.remove('is-active'));
      item.classList.add('is-active');
    });
  });
}