export function showSpinner() {
  const spinner = document.getElementById('spinner');
  if (spinner) spinner.style.display = 'block';
}

export function hideSpinner() {
  const spinner = document.getElementById('spinner');
  if (spinner) spinner.style.display = 'none';
}

export function showError(msg) {
  const errorEl = document.getElementById('error');
  if (errorEl) {
    errorEl.textContent = msg;
    errorEl.style.display = 'block';
  }
}

export function clearError() {
  const errorEl = document.getElementById('error');
  if (errorEl) {
    errorEl.textContent = '';
    errorEl.style.display = 'none';
  }
}

export function renderCards(countries, onCardClick, selectedCountries) {
  const grid = document.getElementById('grid');
  if (!grid) return;
  grid.innerHTML = '';
  
  countries.forEach(country => {
    const card = document.createElement('div');
    card.className = 'card';
    
    // Check if this country is selected
    const isSelected = selectedCountries.some(c => c.cca2 === country.cca2);
    if (isSelected) {
      card.classList.add('selected');
    }
    
    const flag = country.flags?.svg || country.flags?.png || '';
    const name = country.name?.common || 'Unknown';
    const region = country.region || 'Unknown';
    const population = country.population ? country.population.toLocaleString() : 'N/A';
    const capital = country.capital ? country.capital[0] : 'N/A';
    
    card.innerHTML = `
      <img src="${flag}" alt="Flag of ${name}" class="flag">
      <div class="card-content">
        <h3>${name}</h3>
        <p><strong>Region:</strong> ${region}</p>
        <p><strong>Population:</strong> ${population}</p>
        <p><strong>Capital:</strong> ${capital}</p>
      </div>
    `;
    
    card.addEventListener('click', () => onCardClick(country));
    grid.appendChild(card);
  });
}
