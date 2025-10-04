#* @apiTitle Plumber API for Huff Model
#* @apiDescription API to serve GeoJSON data and Huff model results.

library(plumber)
library(jsonlite)
library(geojsonsf)

#* CORS filter
#* @filter cors
cors <- function(res) {
    res$setHeader("Access-Control-Allow-Origin", "*")
    plumber::forward()
}

#* Return map data in GeoJSON format
#* @get /map-data
function() {
  # Sample data: creating a polygon sf object
  polygons <- list(
    list(matrix(c(-1, 51.5, -1, 52, 0, 52, 0, 51.5, -1, 51.5), ncol = 2, byrow = TRUE)),
    list(matrix(c(1, 51.5, 1, 52, 2, 52, 2, 51.5, 1, 51.5), ncol = 2, byrow = TRUE))
  )
  sfc <- sf::st_sfc(lapply(polygons, sf::st_polygon), crs = 4326)
  sf_object <- sf::st_sf(data.frame(id = 1:2, name = c("Zona A", "Zona B")), geometry = sfc)

  # Convert to GeoJSON
  sf_to_geojson(sf_object)
}

#* Calculate Huff model estimation
#* @get /huff-model
#* @param zona The zone to calculate the model for
function(zona="default") {
  # Simulate Huff model calculation
  list(
    zona = zona,
    captacion_estimada = runif(1, 1000, 5000),
    competidores = list(
      list(nombre = "Competidor 1", captacion = runif(1, 500, 1500)),
      list(nombre = "Competidor 2", captacion = runif(1, 500, 1500))
    )
  )
}