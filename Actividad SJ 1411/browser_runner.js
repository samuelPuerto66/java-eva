// browser_runner.js
// Provee runFile(path) que intenta importar como módulo, y si falla, hace fetch+eval.
export async function runFile(path) {
  const output = [];
  const origConsoleLog = console.log;
  const origAlert = window.alert;
  try {
    console.log = (...args) => { output.push(args.join(' ')); };
    window.alert = (msg) => { output.push(String(msg)); };

    try {
      // Intentar import dinámico como módulo ES
      const mod = await import(`./${path}`);
      // Si exporta default como función, llamarla
      if (mod && typeof mod.default === 'function') {
        const res = await mod.default();
        if (res !== undefined) output.push(String(res));
      }
      // Si exporta run, llamarla
      if (mod && typeof mod.run === 'function') {
        const res = await mod.run();
        if (res !== undefined) output.push(String(res));
      }
      if (output.length === 0) output.push('Módulo importado: ' + path);
    } catch (importErr) {
      // Fallback: cargar el archivo como texto y evaluarlo
      try {
        const resp = await fetch(`./${path}`);
        if (!resp.ok) throw new Error('No se pudo cargar ' + path + ' (' + resp.status + ')');
        const code = await resp.text();
        // Ejecutar en función para evitar contaminar global
        const func = new Function('prompt','alert','console','window','document', code);
        func(prompt, alert, console, window, document);
        output.push('Evaluado: ' + path);
      } catch (evalErr) {
        output.push('Error al importar/evaluar: ' + String(importErr) + ' | ' + String(evalErr));
      }
    }
  } catch (err) {
    output.push('Error general: ' + String(err));
  } finally {
    console.log = origConsoleLog;
    window.alert = origAlert;
  }
  return output.join('\n');
}
