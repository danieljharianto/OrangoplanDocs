# Extract Parcel

![Extract Parcel](../assets/Design/D_Extract_Parcel.png){ width="40" }

Extract Parcel cuts the site into plots, using the road outline. It gives every plot with its inner point and area.

## How It Works

The road outline (for example from [Road Offset](Road_Offset.md) or [Road Fillet](Road_Fillet.md)) is a set of closed curves: one large outer edge of the road area, and the blocks enclosed by the roads as holes.

- The **largest** closed curve is taken as the outer edge of the road area. It is subtracted from the site, which gives the plots between the roads and the site boundary.
- All **other** closed curves are the blocks inside the network, and are kept as plots as they are.

For every plot, an inner point and the area are measured in the same way as in [Centroid](../Analyse/Centroid.md).

Open or non-planar road curves are ignored. If no closed road curve is left, the component shows an error.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Roads | Rd | Closed road outline curves. |
| Site | S | The site boundary, one closed curve. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Parcels | P | The plots, as closed curves. |
| Centroids | Ct | One point inside each plot. |
| Areas | A | Area of each plot. |
