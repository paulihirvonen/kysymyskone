// Odotetaan, että HTML-sivu on latautunut
document.addEventListener('DOMContentLoaded', () => {

  // Haetaan elementit sivulta
  const select = document.getElementById('category');
  const button = document.getElementById('random-btn');
  const box = document.getElementById('question-box');
  const mainHeader = document.getElementById('main-header');
  const pageTitle = document.getElementById('page-title');

  // Muuttuja, johon ladatut kysymykset tallennetaan
  let questionData = {};

  // Tämän tiedoston nimeä vaihtamalla voit vaihtaa koko sivun aihetta
  const dataFile = 'data.json';

  // === Päätoiminnallisuus: Datan lataus ===
  
  async function lataaData() {
    try {
      const response = await fetch(dataFile);
      if (!response.ok) {
        throw new Error('Datan lataus epäonnistui: ' + response.statusText);
      }
      questionData = await response.json();
      
      // Kun data on ladattu, rakennetaan sivu
      kaynnistaSivu();

    } catch (error) {
      console.error('Virhe:', error);
      box.innerHTML = `<p>Kysymysten lataus epäonnistui. Tarkista ${dataFile}.</p>`;
      box.classList.add('visible');
    }
  }

  // === Sivun rakennusfunktiot ===

function kaynnistaSivu() {
    // 1. Aseta otsikot
    mainHeader.textContent = questionData.pageTitle;
    pageTitle.textContent = questionData.pageTitle;

    // 2. Rakenna pudotusvalikko
    const categories = questionData.categories || {};
    Object.keys(categories).forEach(key => {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = categories[key];
      select.appendChild(option);
    });

    // 3. Aseta napin kuuntelija päälle
    button.addEventListener('click', arvoUusiKysymys);

    // 4. Näytä tervetuloviesti (MUOKATTU OSA)
    
    // Käytetään hienompaa HTML-rakennetta
    box.innerHTML = `<div><h2>Tervetuloa Kysymyskoneeseen!</h2><p>Valitse haluamasi aihe ja paina "Arvo kysymys".</p></div>`;
    
    // Tuo laatikko näkyviin
    box.classList.add('visible');
    
    // TÄMÄ ON UUSI RIVI:
    // Lisätään erikoistyyli tervetuloviestille
    box.classList.add('welcome-style');
  }

  function arvoUusiKysymys() {
    const category = select.value;
    const q = getRandomQuestion(category);
    showQuestion(q);
  }

  // === Apufunktiot ===

  function getRandomQuestion(category) {
    // Varmistetaan, että kategoria ja kysymyslista löytyy
    const list = questionData.questions?.[category] || questionData.questions?.['all'];
    
    if (!list || list.length === 0) {
      return 'Ei kysymyksiä tässä kategoriassa.';
    }
    return list[Math.floor(Math.random() * list.length)];
  }

  function showQuestion(text) {
    // 1. Häivytä vanha kysymys
    box.classList.remove('visible');
    
    // 2. Odota hetki (animaation ajan) ja vaihda teksti
    setTimeout(() => {
      box.innerHTML = `<p>${text}</p>`;
      // 3. Tuo uusi kysymys näkyviin
      box.classList.add('visible');
    }, 400); // Tämän ajan pitäisi vastata CSS-transition aikaa
  }

function showQuestion(text) {
    // 1. Häivytä vanha kysymys
    box.classList.remove('visible');
    
    // 2. Odota hetki (animaation ajan)
    setTimeout(() => {
      // TÄMÄ ON UUSI RIVI:
      // Poista tervetulotyyli AINA, kun uusi kysymys näytetään
      box.classList.remove('welcome-style');
      
      // 3. Vaihda teksti
      box.innerHTML = `<p>${text}</p>`;
      
      // 4. Tuo uusi kysymys näkyviin
      box.classList.add('visible');
    }, 400); // Tämän ajan pitäisi vastata CSS-transition aikaa
  }

  // === Käynnistetään sovellus ===
  lataaData();

});