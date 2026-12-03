/*
curl -i "URL_DE_TU_API/plantas/ID_PLANTA_1/incidencias"
 */

import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { listarIncidenciasService } from './service.mjs';

export async function listarIncidenciasHandler(incidencia) {
  const esHttp = Boolean(incidencia?.requestContext?.http);
  try {
    const cursor = esHttp ? incidencia.queryStringParameters?.cursor : incidencia?.cursor;
    const resultado = await listarIncidenciasService(cursor);
    return esHttp ? json(200, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
