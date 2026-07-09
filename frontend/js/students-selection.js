// frontend/js/students-selection.js

document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loaderWrapper');
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => loader.style.display = 'none', 300);
    }, 400);
  }
  loadCounts();
});

async function loadCounts() {
  try {
    const res = await fetch('http://localhost:5000/api/v1/students');
    const list = await res.json();
    
    const counts = {
      'I Year': 0,
      'II Year': 0,
      'III Year': 0,
      'IV Year': 0
    };

    list.forEach(s => {
      if (counts[s.year] !== undefined) counts[s.year]++;
    });

    if (document.getElementById('countYear1')) document.getElementById('countYear1').textContent = counts['I Year'];
    if (document.getElementById('countYear2')) document.getElementById('countYear2').textContent = counts['II Year'];
    if (document.getElementById('countYear3')) document.getElementById('countYear3').textContent = counts['III Year'];
    if (document.getElementById('countYear4')) document.getElementById('countYear4').textContent = counts['IV Year'];
  } catch (e) {
    console.error("Error loading students count:", e);
  }
}
