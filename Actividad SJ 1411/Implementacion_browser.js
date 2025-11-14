// Versión para navegador de la implementación de estudiantes.
import { Estudiante, RegistroEstudiantes } from './RegistroEstudiante.js';

export async function runImplementacion(){
  // Usaremos localStorage para guardar/read estudiantes bajo clave 'estudiantes'
  const registro = new RegistroEstudiantes();

  // Agregar estudiantes
  registro.agregar(new Estudiante("Ana", [85, 90, 88]));
  registro.agregar(new Estudiante("Carlos", [78, 82, 80]));
  registro.agregar(new Estudiante("María", [92, 95, 91]));

  // Mostrar promedio general
  const prom = registro.promedioGeneral();

  // Guardar en localStorage
  localStorage.setItem('estudiantes', registro.aJSON());
  const guardado = 'Datos guardados en localStorage (estudiantes)';

  // Leer de localStorage (simula fs.readFile)
  const datos = JSON.parse(localStorage.getItem('estudiantes'));

  let out = 'Promedio general del curso: ' + prom + '\n';
  out += guardado + '\n';
  out += '\nDatos cargados desde localStorage:\n' + JSON.stringify(datos, null, 2);
  return out;
}
