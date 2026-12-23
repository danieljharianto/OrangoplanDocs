# Reference by Layer

![Reference by Layer](../assets/Utility/U_Reference_by_Layer.png){ width="40" }

Reference by Layer reads all objects on a Rhino layer into Grasshopper, together with their IDs and layer names. It is usually the first component of a definition.

## How It Works

Type the name of a layer. The objects on it are read with one branch per layer. Two buttons on the component change what is read:

- **Sublayers**: when ON, the sublayers (and their sublayers) are read too, each in its own branch. Use it to read, for example, a parent layer *Building* with one sublayer per building function.
- **Remap**: when OFF, a branch's number follows the layer's position in the layer tree. When ON, branches are renumbered {0}, {1}, {2}… in order.

All four outputs share the same branches, so the geometry, the IDs and the layer names of one object stay in step.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Input Layer | L | Name of the layer. A sublayer can be given by its own name. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Geometry | Geo | The objects' geometry, one branch per layer. |
| Object IDs | Guid | The objects' IDs. Use these for Extract or Edit Object Attributes. |
| Layer Paths | LPath | Full layer path of each object, for example `Building::Crv_Housing`. |
| Layer Name | LName | Layer name only, without its parents, for example `Crv_Housing`. |
