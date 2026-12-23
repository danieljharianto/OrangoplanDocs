# Extrude Building

![Extrude Building](../assets/Design/D_Extrude_Building.png){ width="40" }

Extrude Building raises building footprints into volumes, one box per floor. Towers are placed on top of the podium they stand on.

## How It Works

Every footprint has a type and a number of floors:

- **landed** buildings start at the ground.
- **tower** buildings start on top of the tallest landed building whose footprint they overlap, or at the ground if they overlap none.

Each floor is a separate closed box of **Floor Height**, so the result can be counted floor by floor. Footprints drawn in either direction (clockwise or counter-clockwise) go up.

Types other than landed and tower (upper or lower case both work) are skipped, and so are footprints with 0 floors.

!!! info "One branch per building keeps the floors together"
    The outputs keep the paths of the input tree. Graft the three inputs (curves, types, floors) to get one branch per building, holding all its floors.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Curves | C | Building footprints, closed curves. |
| Types | T | `landed` or `tower`, one per footprint. |
| Floors | F | Number of floors, one whole number per footprint. |
| Floor Height | H | Height of one floor. Default 3.5. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| All Extrusions | All | Floors of all buildings. |
| Landed Extrusions | Landed | Floors of the landed buildings. |
| Tower Extrusions | Tower | Floors of the towers. |
