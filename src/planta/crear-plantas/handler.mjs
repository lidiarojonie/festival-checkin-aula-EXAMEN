/*
curl -i -X POST "URL_DE_TU_API/plantas" \
    -H 'Content-Type: application/json' \
    -d '{"nombre":"Laurel joven","alturaCm":45,"sector":"Umbráculo"}'
*/
import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearPlantasService } from './service.mjs';

export async function handler(plantas) {
  try {
    const { nombre, alturaCm, sector } = JSON.parse(plantas.body);
    const planta = await crearPlantasService(nombre, alturaCm, sector);
    return json(201, planta);
  } catch (error) {
    return responderErrorHttp(error);
  }
}