import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number'
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../../datos/dynamo.mjs';

export const TABLA_INCIDENCIA = new Table({
  name: "INCIDENCIAS",
  documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' }
});

export const MODELO_INCIDENCIA = new Entity({
  name: 'INCIDENCIAS',
  table: TABLA_INCIDENCIA,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('INCIDENCIA_ID'),
    descripcion: string().savedAs('DESCRIPCION'),
    prioridad: number().savedAs('PRIORIDAD'),
    ubicacion: string().savedAs('UBICACION'),
    plantaId: number().savedAs('PLANTA_ID')
  })
});