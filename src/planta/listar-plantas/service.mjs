import { listarPlantasRepository } from './repository.mjs';

export function listarPlantasService(cursor) {
  return listarPlantasRepository(cursor);
}
