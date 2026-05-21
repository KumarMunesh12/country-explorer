export async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);
  
  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error("Country not found. Try a different name.");
    }
    
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error("Request timed out. Please try again.");
    }
    if (error.message === "Country not found. Try a different name.") {
      throw error;
    }
    throw new Error("Network error or something went wrong.");
  }
}

export async function searchCountries(query) {
  if (!query || query.length < 2) {
    throw new Error("Please enter at least 2 characters.");
  }
  const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(query)}`;
  return await fetchWithTimeout(url);
}

export async function getByRegion(region) {
  if (region === 'all') {
    return await fetchWithTimeout(`https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags,cca2`);
  }
  const url = `https://restcountries.com/v3.1/region/${encodeURIComponent(region)}`;
  return await fetchWithTimeout(url);
}

export async function getCountry(code) {
  const url = `https://restcountries.com/v3.1/alpha/${encodeURIComponent(code)}`;
  return await fetchWithTimeout(url);
}
