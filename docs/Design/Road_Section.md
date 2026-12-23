# Road Section

![Road Section](../assets/Design/D_Road_Section.png){ width="40" }

Road Section draws the cross-section of one road type, with labelled widths, cars and trees, and gives the same section as a table row. That row can be saved with [CSV Export](../Table/CSV_Export.md) and used by [Section to Plan](Section_to_Plan.md) to draw the road in plan.

## How It Works

The section is built symmetrically from the outside in:

*sidewalk · curb · lanes · island · lanes · curb · sidewalk*

- **Ped Count** sidewalk paths of **Ped Width** on each side, each with a tree.
- One curb of **Curb Width** on each side.
- **Headway Count** lanes of **Headway Width** on each side, each with a car.
- An island of **Island Width** in the middle, with a tree. An island narrower than 0.01 is left out.

The total width is:

*Total ROW = 2 × (Headway Count × Headway Width + Ped Count × Ped Width + Curb Width) + Island Width*

Every part is labelled with its name and width. Below the section, a plan strip of the same parts is drawn.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Headway Count | Hc | Lanes on each side. Default 2. |
| Headway Width | Hw | Width of one lane. Default 3.5. |
| Ped Count | Pc | Sidewalk paths on each side. Default 1. |
| Ped Width | Pw | Width of one sidewalk path. Default 1.5. |
| Curb Width | Cw | Width of one curb. Default 0.5. |
| Island Width | Iw | Width of the centre island. Default 1. |
| Lane Height | H | Drawing height of the section parts. Default 0.2. |
| Text Height | T | Height of the labels. Default 0.2. |
| Origin | O | Optional. Where the section is drawn. Use one point per section to lay out several sections. |
| Type | Ty | Optional. Name of this road type, written in the first column of the row, for example ROW_18. Use the same name as the road's layer. Default ROW. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Section Rectangles | Rects | The parts of the section as closed rectangles. |
| Embedded Geometry | Geo | Cars, trees and dimension ticks. |
| Section Headers | SH | Column names: Type, Headway Count, Headway Width, Ped Count, Ped Width, Curb Width, Island Width, Total ROW. Connect to the Headers of CSV Export. |
| Section Data | SD | The section as one row, in the same column order. Several sections give one branch per row. Connect to the Data of CSV Export. |
