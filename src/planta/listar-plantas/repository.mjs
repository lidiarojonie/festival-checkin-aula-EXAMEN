import { ScanCommand } from 'dynamodb-toolbox/table/actions/scan';
import { MODELO_PLANTA } from '../models/planta.model.mjs';

const PLANTAS_POR_PAGINA = 25;

export async function listarPlantasRepository(cursor) {
  const inicio = cursor == null ? undefined : { PLANTA_ID: Int(cursor) };

  const { Items = [], LastEvaluatedKey } = await MODELO_PLANTA.table.build(ScanCommand)
    .entities(MODELO_PLANTA)
    .options({
      consistent: true,
      limit: PLANTAS_POR_PAGINA,
      exclusiveStartKey: inicio
    })
    .send();

  return {
    plantas: Items.map(({ plantaId, alturaCm, sector }) => ({ plantaId: String(plantaId), alturaCm, sector })),
    siguienteCursor: LastEvaluatedKey ? String(LastEvaluatedKey.PLANTA_ID) : null
  };
}
