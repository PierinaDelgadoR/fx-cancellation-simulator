import { breakdownA1A2, round2, fmt } from './utils.js';
import { loadCases, saveCase, removeCase } from './storage.js';

const form = document.getElementById('form-frac');
const results = document.getElementById('results');
const errorBox = document.getElementById('error');
const btnSave = document.getElementById('btn-save');
const tbody = document.querySelector('#history tbody');

let lastCalc = null;

function showError(msg){
  errorBox.textContent = msg;
  errorBox.style.display = 'block';
}

function clearError(){
  errorBox.textContent = '';
  errorBox.style.display = 'none';
}

function renderResults({A, A1, A2, D, E, B, G, F}){
  const ratioPct = (D/E)*100;
  results.hidden = false;
  results.innerHTML = `
    <h3>Result</h3>
    <div>A (Service Cost): <b>${fmt(A)}</b></div>
    <div>A1 (Commission 25%): <b>${fmt(A1)}</b></div>
    <div>A2 (Supplier 75%): <b>${fmt(A2)}</b></div>
    <div>Supplier give-up: D/E = ${fmt(D)} / ${fmt(E)} → ${ratioPct.toFixed(2)}%</div>
    <div>B = A2 × (D/E): <b>${fmt(B)}</b></div>
    <div>Refund F = B + A1×G: <b>${fmt(F)}</b></div>
  `;
}

function renderHistory(){
  const cases = loadCases();
  tbody.innerHTML = '';
  cases.filter(c => c.method === 'fractional').forEach(c=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${new Date(c.date).toLocaleString()}</td>
      <td>Fractional</td>
      <td>${fmt(c.A)}</td>
      <td>${fmt(c.B)}</td>
      <td>${fmt(c.F)}</td>
      <td><button data-id="${c.id}" class="btn btn-secondary">Delete</button></td>
    `;
    tbody.appendChild(tr);
  });
}

tbody.addEventListener('click', e=>{
  if(e.target.matches('button[data-id]')){
    removeCase(e.target.dataset.id);
    renderHistory();
  }
});

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  clearError();
  results.hidden = true;
  btnSave.disabled = true;
  lastCalc = null;

  const A = parseFloat(document.getElementById('A').value);
  const E = parseFloat(document.getElementById('E').value);
  const D = parseFloat(document.getElementById('D').value);
  const G = parseFloat(document.getElementById('G').value);

  const valid = (A>0) && (E>0) && (D>=0 && D<=E) && (G>=0 && G<=100);
  if(!valid){
    showError('Check inputs: A>0, E>0, 0≤D≤E, G 0–100.');
    return;
  }

  const {A1, A2} = breakdownA1A2(A);
  const B = round2(A2 * (D/E));
  const F = round2(B + (A1 * (G/100)));

  lastCalc = { A, A1, A2, D, E, B, G, F, method:'fractional' };
  renderResults(lastCalc);
  btnSave.disabled = false;
});

btnSave.addEventListener('click', ()=>{
  if(!lastCalc) return;
  saveCase({ id: crypto.randomUUID(), date: new Date().toISOString(), ...lastCalc });
  btnSave.disabled = true;
  renderHistory();
});

renderHistory();
