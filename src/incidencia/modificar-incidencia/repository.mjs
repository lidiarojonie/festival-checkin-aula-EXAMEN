import { EntityRepository } from 'dynamodb-toolbox'
import { MODELO_INCIDENCIA} from '../models/incidencia.model.mjs'

export async function modificarPrioridadRepository(incidenciaIa, prioridad){
    const { Attributes } = await MODELO_INCIDENCIA.build(EntityRepository).update(
        { incidenciaId, prioridad },
        {
            condition: {attr: 'incidenciaId', exists: true},
            returnValues: 'ALL_NEW'
        }
    );
    return Attributes;
}