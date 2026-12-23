# Section to Plan

![Section to Plan](../assets/Design/D_Section_To_Plan.png){ width="40" }

Section to Plan draws the road plan from a table of road sections. Every road centreline gets the lines of its section: right-of-way, back of curb, carriageway, lanes, island and sidewalk divisions.

## How It Works

1. Each road centreline gets a road type, from **Road Type**. The type is looked up in the **Type** column of the section table (from [Road Section](Road_Section.md) or [CSV Import](../Table/CSV_Import.md)).
2. From the section, the component knows how far from the centreline each line lies: the island, the lanes, the curb and the sidewalks.
3. Lines that run along the whole network (right-of-way, back of curb, carriageway) are merged across junctions. Block corners are rounded with **Corner Radius**; the right-of-way and back-of-curb corners follow with smaller radii.
4. Lines that belong to one road (lane lines, island edges, sidewalk divisions) stop where they meet another road.

**Matched Type** shows which section was used for each road. An empty item means its type was not found in the table.

!!! warning "Road types must match exactly"
    The names in Road Type must be exactly the names in the Type column, for example `ROW_18`. A simple way to keep them in step is to put each road type on its own layer, read them with [Reference by Layer](../Utility/Reference_by_Layer.md), and use its Layer Name output as Road Type.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Roads | C | Road centrelines, one branch per road type (for example the Geometry of Reference by Layer). |
| Road Type | Ty | Road type per branch of Roads, or per curve (for example the Layer Name of Reference by Layer). |
| Headers | H | Optional. Column names of the section table. When empty, the first row of Data is used. |
| Data | D | The section table, one branch per row. Columns: Type, Headway Count, Headway Width, Ped Count, Ped Width, Curb Width, Island Width. |
| Corner Radius | R | Curb corner radius at junctions. Default 6. 0 gives sharp corners. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| ROW | ROW | Right-of-way boundary, as closed curves. The holes are the blocks. |
| Curb | Cb | Back of curb, where the sidewalk starts, as closed curves. |
| Carriageway | Cw | Carriageway edge (curb face), as closed curves. |
| Sidewalk Lines | Pl | Lines between sidewalk paths, when Ped Count is more than 1. |
| Lane Lines | L | Lines between lanes, stopped at junctions. |
| Island | I | Island edges, stopped at junctions. |
| Matched Type | MT | Section type used for each road curve; empty when not found. |
