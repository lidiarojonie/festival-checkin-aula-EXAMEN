/*
curl -i "URL_DE_TU_API/plantas"
 */

import { json, responderErrorHttp } from '../../http/respuesta.mjs';
import { listarPlantasService } from './service.mjs';

export async function listarPlantasHandler(planta) {
  const esHttp = Boolean(planta?.requestContext?.http);
  try {
    const cursor = esHttp ? planta.queryStringParameters?.cursor : planta?.cursor;
    const resultado = await listarPlantasService(cursor);
    return esHttp ? json(200, resultado) : resultado;
  } catch (error) {
    if (esHttp) return responderErrorHttp(error);
    throw error;
  }
}
