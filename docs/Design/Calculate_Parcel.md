# Calculate Parcel

![Calculate Parcel](../assets/Design/D_Calculate_Parcel.png){ width="40" }

Calculate Parcel measures the buildings on every plot: footprint, building coverage ratio (BCR), gross floor area (GFA), floor area ratio (FAR) and the highest building.

## How It Works

A building belongs to a plot when its centroid lies inside the plot or on its edge. For every plot:

| Result | Calculation |
|---|---|
| Footprint | Sum of the footprint areas of its buildings. |
| GFA | Sum of *footprint area × floors* of its buildings. |
| BCR | Footprint ÷ plot area, rounded to 2 decimals. |
| FAR | GFA ÷ plot area, rounded to 2 decimals. |
| Max Floor | Floors of its highest building. |

A plot without buildings gets 0 everywhere.

!!! warning "One item per building"
    Building Centroids, Building Area and Building Floors must have the same length, in the same order: one item per building. Otherwise the component stops with an error.

Buildings whose centroid lies in no plot are left out of every total; the component shows a warning with their number. Open or non-planar plot curves are skipped, also with a warning.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Building Centroids | ctBld | One point per building, for example from [Centroid](../Analyse/Centroid.md). |
| Building Area | areaBld | Footprint area per building. |
| Building Floors | floorBld | Number of floors per building. |
| Parcels | P | The plots, closed curves. A tree is allowed. |

## Outputs

Every output has one branch per plot.

| Name | Nick | Description |
|---|---|---|
| Footprint | Fp | Total building footprint on the plot. |
| BCR | BCR | Building coverage ratio. |
| GFA | GFA | Gross floor area. |
| FAR | FAR | Floor area ratio. |
| Max Floor | MaxF | Floors of the highest building. |
