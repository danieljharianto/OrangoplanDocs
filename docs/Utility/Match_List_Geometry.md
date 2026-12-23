# Match List Geometry

![Match List Geometry](../assets/Utility/U_Match_List_Geometry.png){ width="40" }

Match List Geometry picks geometry by a text that belongs to it. For example: give the footprints whose type is *tower*.

## How It Works

It works like [Match List Text](Match_List_Text.md): each text item is compared with the **Mask List**. Where it matches, the geometry at the same place in **Matches List** is passed on; where it does not, the result is empty (null). The tree structure stays the same, so results line up with the input.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Text Tree | Text | Text to check, one item per geometry. |
| Mask List | Mask | The wanted values. |
| Matches List | M | Geometry, in the same structure as Text Tree. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Boolean Tree | Bool | True where the item matches. |
| Matched Tree Result | Matched Values | The matching geometry; empty where there is no match. |
