/*
curl -i -X PATCH "URL_DE_TU_API/plantas/ID_PLANTA_1/incidencias" \
    -H 'Content-Type: application/json' \
    -d '{"prioridad":3}'
*/

import { modificarPrioridadService } from './service.mjs';

export async function handler(event){
    const incidenciaId = Number(event.pathParameters.incidenciaId);
    const { prioridad } = JSON.parse(event.body);
    const resultado = await modificarPrioridadService(incidenciaId, prioridad);

    return ({statusCode: 200, body:JSON.stringify(resultado)});
}