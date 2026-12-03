import { MODELO_INCIDENCIA } from '../models/incidencia.model.mjs';
import { EntityRepository } from 'dynamodb-toolbox';

export async function listarIncidenciaRepository() {
  const {Items = []} = await MODELO_INCIDENCIA.build(EntityRepository)
    .scan(
      {consistent : true}
    );
    return Items;
}
