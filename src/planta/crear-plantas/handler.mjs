/*
curl -i -X POST "URL_DE_TU_API/obras" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Reforma de la plaza","presupuestoEuros":15000}'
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