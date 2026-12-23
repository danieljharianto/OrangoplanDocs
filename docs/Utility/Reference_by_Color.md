# Reference by Color

![Reference by Color](../assets/Utility/U_Reference_by_Color.png){ width="40" }

Reference by Color reads the Rhino objects that are displayed in a given colour. Use it when the model is organised by colour rather than by layer.

## How It Works

The colour of every object is read as it is displayed: an object coloured *by layer* has its layer's colour. An object matches a target colour when each of its red, green and blue values differs from the target by at most **Tolerance**. An object that matches several target colours goes to the first one.

Press **Refresh** to read the model again after it has changed.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Color | C | Target colours, one branch per colour in the outputs. |
| Tolerance | T | Allowed difference per colour channel (0–255). Default 10. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Objects | Obj | Geometry of the matching objects, one branch per target colour. |
| Color Index | Idx | For each matching object, the index of the target colour it matched. |
| Object IDs | Guid | IDs of the matching objects, one branch per target colour. |
