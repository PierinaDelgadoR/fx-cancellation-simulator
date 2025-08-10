const KEY = 'fxCases';

export function loadCases(){
  try { return JSON.parse(localStorage.getItem(KEY)) || []; }
  catch { return []; }
}

export function saveCase(caso){
  const cases = loadCases();
  cases.push(caso);
  localStorage.setItem(KEY, JSON.stringify(cases));
}

export function removeCase(id){
  const cases = loadCases().filter(c => c.id !== id);
  localStorage.setItem(KEY, JSON.stringify(cases));
}
