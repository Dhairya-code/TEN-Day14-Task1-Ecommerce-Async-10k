import { expandTo10kProducts, filter10kProducts } from './fetch10kLogic.js';

const weatherBadge = document.getElementById('weather-badge');
const cardsGrid = document.getElementById('cards-grid');
const statusBanner = document.getElementById('status-banner');
const searchInput = document.getElementById('search-input');
const refreshBtn = document.getElementById('refresh-btn');

let allProducts = [];

function render() {
  const start = performance.now();
  const { visible, totalMatched, error } = filter10kProducts(allProducts, {
    query: searchInput?.value ?? '',
    maxVisible: 24
  });
  if (error) {
    statusBanner.textContent = error;
    cardsGrid.innerHTML = '';
    return;
  }
  cardsGrid.innerHTML = visible
    .map(
      (p) => `
      <article class="card">
        ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy" />` : ''}
        <div class="card-body">
          <h3>${p.name}</h3>
          <p class="card-meta">${p.id} • ${p.category}</p>
          <p class="card-meta"><strong>$${p.price.toFixed(2)}</strong></p>
        </div>
      </article>`
    )
    .join('');
  const elapsed = (performance.now() - start).toFixed(2);
  statusBanner.textContent = `Showing ${visible.length} of ${totalMatched} matched (from ${allProducts.length} records) in ${elapsed} ms`;
}

async function loadApis() {
  try {
    statusBanner.textContent = 'Fetching live APIs and building 10,000-record catalogue...';
    const [wRes, cRes] = await Promise.all([
      fetch('https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current_weather=true'),
      fetch('https://rickandmortyapi.com/api/character?page=1')
    ]);
    if (wRes.ok) {
      const w = await wRes.json();
      const cw = w.current_weather;
      weatherBadge.textContent = cw ? `Hub Weather: ${cw.temperature}°C` : 'Hub Weather: Ready';
    }
    const cData = cRes.ok ? await cRes.json() : { results: [{ name: 'Nova Item', species: 'Tech', image: '' }] };
    allProducts = expandTo10kProducts(cData.results || [], 10000);
    render();
  } catch (err) {
    console.error('[Load10kError]', err);
    statusBanner.textContent = 'Could not load live APIs.';
  }
}

searchInput?.addEventListener('input', render);
refreshBtn?.addEventListener('click', loadApis);
loadApis();
