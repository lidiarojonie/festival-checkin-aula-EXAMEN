import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../../datos/dynamo.mjs';

export const TABLA_PLANTA = new Table({
  name: "PLANTAS",
  documentClient: db,
  partitionKey: { name: 'PLANTA_ID', type: 'number' }
});

export const MODELO_PLANTA = new Entity({
  name: 'PLANTAS',
  table: TABLA_PLANTA,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('PLANTA_ID'),
    nombre: string().savedAs('NOMBRE'),
    alturaCm: number().savedAs('ALTURA_CM'),
    sector: string().savedAs('SECTOR')
  })
});