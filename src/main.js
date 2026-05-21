import { searchCountries, getByRegion } from './api.js';
import { showSpinner, hideSpinner, showError, clearError, renderCards } from './ui.js';

let currentCountries = [];
let selectedCountries = [];

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const regionSelect = document.getElementById('regionSelect');
  const compareBtn = document.getElementById('compareBtn');
  const comparePanel = document.getElementById('comparePanel');
  const compareContent = document.getElementById('compareContent');
  const closeCompareBtn = document.getElementById('closeCompareBtn');

  // Load initial countries
  loadInitialCountries();

  // Debounce setup
  let debounceTimeout;
  
  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimeout);
    const query = e.target.value.trim();
    
    debounceTimeout = setTimeout(() => {
      if (query.length === 0) {
        if (regionSelect.value === 'all') {
            loadInitialCountries();
        } else {
            handleRegionChange(regionSelect.value);
        }
        return;
      }
      handleSearch(query);
    }, 400);
  });

  regionSelect.addEventListener('change', (e) => {
    searchInput.value = '';
    handleRegionChange(e.target.value);
  });
  
  compareBtn.addEventListener('click', () => {
    if (selectedCountries.length === 2) {
      showComparePanel();
    }
  });

  closeCompareBtn.addEventListener('click', () => {
    comparePanel.classList.add('hidden');
    selectedCountries = [];
    updateCompareButton();
    renderCards(currentCountries, handleCardClick, selectedCountries);
  });

  async function loadInitialCountries() {
    try {
      clearError();
      showSpinner();
      const countries = await getByRegion('all');
      currentCountries = countries;
      renderCards(currentCountries, handleCardClick, selectedCountries);
    } catch (err) {
      showError(err.message);
    } finally {
      hideSpinner();
    }
  }

  async function handleSearch(query) {
    try {
      clearError();
      showSpinner();
      const countries = await searchCountries(query);
      currentCountries = countries;
      renderCards(currentCountries, handleCardClick, selectedCountries);
    } catch (err) {
      currentCountries = [];
      renderCards([], handleCardClick, selectedCountries);
      showError(err.message);
    } finally {
      hideSpinner();
    }
  }

  async function handleRegionChange(region) {
    try {
      clearError();
      showSpinner();
      const countries = await getByRegion(region);
      currentCountries = countries;
      renderCards(currentCountries, handleCardClick, selectedCountries);
    } catch (err) {
      currentCountries = [];
      renderCards([], handleCardClick, selectedCountries);
      showError(err.message);
    } finally {
      hideSpinner();
    }
  }

  function handleCardClick(country) {
    // Check if already selected
    const index = selectedCountries.findIndex(c => c.cca2 === country.cca2);
    if (index > -1) {
      // Deselect
      selectedCountries.splice(index, 1);
    } else {
      // Select
      if (selectedCountries.length < 2) {
        selectedCountries.push(country);
      } else {
        // Replace second selection
        selectedCountries[1] = country;
      }
    }
    updateCompareButton();
    renderCards(currentCountries, handleCardClick, selectedCountries);
  }

  function updateCompareButton() {
    if (selectedCountries.length === 2) {
      compareBtn.classList.remove('hidden');
    } else {
      compareBtn.classList.add('hidden');
    }
  }

  function showComparePanel() {
    const [c1, c2] = selectedCountries;
    
    compareContent.innerHTML = `
      <div class="compare-col">
        <img src="${c1.flags?.svg || c1.flags?.png}" alt="Flag">
        <h3>${c1.name?.common}</h3>
        <p><strong>Region:</strong> ${c1.region}</p>
        <p><strong>Population:</strong> ${c1.population ? c1.population.toLocaleString() : 'N/A'}</p>
        <p><strong>Capital:</strong> ${c1.capital ? c1.capital[0] : 'N/A'}</p>
      </div>
      <div class="compare-col">
        <img src="${c2.flags?.svg || c2.flags?.png}" alt="Flag">
        <h3>${c2.name?.common}</h3>
        <p><strong>Region:</strong> ${c2.region}</p>
        <p><strong>Population:</strong> ${c2.population ? c2.population.toLocaleString() : 'N/A'}</p>
        <p><strong>Capital:</strong> ${c2.capital ? c2.capital[0] : 'N/A'}</p>
      </div>
    `;
    comparePanel.classList.remove('hidden');
  }
});
