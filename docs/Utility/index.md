---
title: Utility
---

# ![](../assets/Section/Utility.png){ .op-title-icon }Utility

The Utility components connect Grasshopper with the Rhino model. They read Rhino objects by layer or colour, read and write the attribute text stored on them, and bake results back with their attributes.

| Component | What it does |
|---|---|
| ![Reference by Layer](../assets/Utility/U_Reference_by_Layer.png){ width="28" } [Reference by Layer](Reference_by_Layer.md) | Reads the objects on a layer, and on its sublayers. |
| ![Reference by Color](../assets/Utility/U_Reference_by_Color.png){ width="28" } [Reference by Color](Reference_by_Color.md) | Reads the objects that have a given colour. |
| ![Extract Object Attributes](../assets/Utility/U_Extract_Object_Attributes.png){ width="28" } [Extract Object Attributes](Extract_Object_Attributes.md) | Reads the attribute text (user text) and layer of an object. |
| ![Edit Object Attributes](../assets/Utility/U_Edit_Object_Attributes.png){ width="28" } [Edit Object Attributes](Edit_Object_Attributes.md) | Writes attribute text onto Rhino objects. |
| ![Bake with Attributes](../assets/Utility/U_Bake_With_Attributes.png){ width="28" } [Bake with Attributes](Bake_with_Attributes.md) | Adds Grasshopper geometry to the Rhino model, with attribute text. |
| ![Match List Text](../assets/Utility/U_Match_List_Text.png){ width="28" } [Match List Text](Match_List_Text.md) | Marks the text items that appear in a list, and picks matching items. |
| ![Match List Geometry](../assets/Utility/U_Match_List_Geometry.png){ width="28" } [Match List Geometry](Match_List_Geometry.md) | Picks the geometry whose text appears in a list. |

!!! info "Attributes live on Rhino objects"
    Attribute text ("user text") is stored on the Rhino object, not on Grasshopper geometry. Read and edit it through the object's ID (the **Guid** output of the Reference components), not through its geometry.
