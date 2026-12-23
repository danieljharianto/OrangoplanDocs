# GeoJSON Export

![GeoJSON Export](../assets/Utility/U_Export_GeoJSON.png){ width="40" }

GeoJSON Export writes points, curves and surfaces to a GeoJSON file, with optional attributes for every feature.

## How It Works

Nothing is written until you press **Export**. Points become Point features, curves become LineString features and surfaces become Polygon features. The features are written in this order: first all points, then all curves, then all surfaces. **Properties** are matched to the features in the same order: the first properties item goes to the first point, and so on.

When EPSG is not 4326, the code is written into the file as its coordinate system.

!!! warning "Coordinates are written as they are"
    The model coordinates are written without conversion. They are not converted back to longitude and latitude, and a moved origin (Remap Center in GeoJSON Import) is not undone. Write the EPSG code of the coordinates your model is actually in. A model in local metres is not EPSG 4326, and GIS software will place it in the wrong location if it is labelled that way.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Points | Pts | Optional. Points to write. |
| Curves | Crv | Optional. Curves to write. |
| Polygons | Poly | Optional. Flat surfaces to write. |
| Output File | File | Where to write the .geojson file. A relative path is written next to the saved .gh file. |
| CRS/EPSG | EPSG | EPSG code of the coordinates. Default 4326. |
| Properties | Props | Optional. One JSON text per feature, for example `{"name": "A", "floors": 4}`. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| GeoJSON String | GJ | The written GeoJSON as text. |
| File Path | Path | Full path of the written file. |
| Feature Count | Count | Number of features written. |
