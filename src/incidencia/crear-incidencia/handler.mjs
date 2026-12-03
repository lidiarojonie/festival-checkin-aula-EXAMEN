/*
curl -i -X POST "URL_DE_TU_API/plantas/ID_PLANTA_1/incidencias" \
    -H 'Content-Type: application/json' \
    -d '{"descripcion":"Gotero obstruido","prioridad":45,"ubicacion":"Gotero de la maceta"}'
 */

import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { crearUsuarioService } from './service.mjs';

export async function handler(event) {
  const esHttp = Boolean(event?.requestContext?.http);
  try {
    const { incidendiaId, descripcion, prioridad, ubicacion, plantaId } = esHttp ? JSON.parse(event.body) : (event ?? {});
    const resultado = await crearUsuarioService({ incidendiaId, descripcion, prioridad, ubicacion, plantaId });
    return esHttp ? json(201, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
