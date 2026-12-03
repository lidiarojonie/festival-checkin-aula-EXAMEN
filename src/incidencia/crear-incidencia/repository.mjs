import { MODELO_INCIDENCIA } from '../models/incidencia.model.mjs';
import { EntityRepository } from 'dynamodb-toolbox';

export async function crearIncidenciaRepository(incident) {
  await MODELO_INCIDENCIA.build(EntityRepository)
    .put(
      incident,
      {condition: {attr: 'incidenciaId', exists: false}}
    );
}
