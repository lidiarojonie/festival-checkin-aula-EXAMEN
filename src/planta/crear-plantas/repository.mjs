import { EntityRepository } from 'dynamodb-toolbox/entity/actions/repository';
import { MODELO_PLANTA } from '../models/planta.model.mjs';

export async function crearPlantasRepository(planta) {
  await MODELO_PLANTA.build(EntityRepository).put(planta, {
    condition: { attr: 'id', exists: false }
  });
}