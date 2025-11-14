// implementaciones_browser/log_storage.js
// Reemplaza operaciones de fs por localStorage bajo la clave 'log'

export function createLog(){
  const fecha = new Date().toISOString();
  const contenido = `Log creado: ${fecha}\n`;
  localStorage.setItem('log', contenido);
  return "Archivo (log) creado en localStorage.";
}

export function appendLog(line){
  const prev = localStorage.getItem('log') || '';
  const nuevo = prev + line + '\n';
  localStorage.setItem('log', nuevo);
  return "Entrada agregada al log en localStorage.";
}

export function readLog(){
  const data = localStorage.getItem('log');
  if (!data) return "(log vacío)";
  return data;
}

export function updateLog(newContent){
  localStorage.setItem('log', newContent + '\n');
  return "log actualizado en localStorage.";
}

export function deleteLog(){
  localStorage.removeItem('log');
  return "log eliminado (localStorage).";
}
