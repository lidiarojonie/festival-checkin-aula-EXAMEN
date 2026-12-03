import { listarIncidenciasRepository } from './repository.mjs';

export function listarIncidenciasService(cursor) {
  return listarIncidenciasRepository(cursor);
}