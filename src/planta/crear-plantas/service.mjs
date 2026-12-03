import { crearPlantasRepository } from './repository.mjs';

export async function crearPlantasService(nombre, alturaCm, sector) {
  const planta = {
    id: Date.now(),
    nombre,
    alturaCm,
    sector
  };

  await crearPlantasRepository(planta);
  return planta;
}