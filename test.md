# Caso 01

## Crear planta
curl -i -X POST "URL_DE_TU_API/plantas" \
    -H 'Content-Type: application/json' \
    -d '{"nombre":"Laurel joven","alturaCm":45,"sector":"Umbráculo"}'

## Listar plantas
curl -i "URL_DE_TU_API/plantas"


# Caso 02

## Crear incidencia
curl -i -X POST "URL_DE_TU_API/plantas/ID_PLANTA_1/incidencias" \
    -H 'Content-Type: application/json' \
    -d '{"descripcion":"Gotero obstruido","prioridad":45,"ubicacion":"Gotero de la maceta"}'


## Listar incidencias
curl -i "URL_DE_TU_API/plantas/ID_PLANTA_1/incidencias"

## Modificar prioridad incidencia
curl -i -X PATCH "URL_DE_TU_API/plantas/ID_PLANTA_1/incidencias" \
    -H 'Content-Type: application/json' \
    -d '{"prioridad":3}'

## Listar otra vez incidencias
curl -i "URL_DE_TU_API/plantas/ID_PLANTA_1/incidencias"    