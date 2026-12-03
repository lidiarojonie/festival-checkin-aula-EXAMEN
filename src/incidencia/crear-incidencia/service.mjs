import { crearIncidenciasRepository } from './repository.mjs';

export async function crearIncidenciasService(descripcion, prioridad, ubicacion, plantaId) {
  const incidencia = {
    id: Date.now(),
    descripcion,
    prioridad,
    ubicacion,
    plantaId
  };

  await crearIncidenciasRepository(incidencia);
  return incidencia;
}