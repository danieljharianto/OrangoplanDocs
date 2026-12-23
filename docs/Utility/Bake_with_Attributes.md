# Bake with Attributes

![Bake with Attributes](../assets/Utility/U_Bake_With_Attributes.png){ width="40" }

Bake with Attributes adds Grasshopper geometry to the Rhino model, with attribute text (user text) on every object. Use it to save a generated plan together with its data, for example plots with their area and FAR.

## How It Works

Nothing is added until you press **Bake**. Each branch of Geometry gets the keys and values of the branch with the same path. A single list of keys and values, on a path that does not exist in Geometry, is applied to all geometry. A branch whose keys and values have different lengths is skipped, with a warning.

All objects of one bake form one undo step in Rhino.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Geometry | Geo | Geometry to bake. |
| Keys | K | Optional. Attribute names, one branch per Geometry branch, or one list for all. |
| Values | V | Optional. Attribute values, in the same structure as Keys. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Object ID | ID | IDs of the new Rhino objects. |
| Status | Stat | How many objects were baked, and how many branches were skipped. |
