# Extract Object Attributes

![Extract Object Attributes](../assets/Utility/U_Extract_Object_Attributes.png){ width="40" }

Extract Object Attributes reads the attribute text (user text) stored on a Rhino object, and the layer it is on. Use it to read data such as the number of floors or the building type of each footprint.

## How It Works

For each object ID, all attribute keys and their values are read, in the same order. To get one value, for example *Floor*, find its index in the keys with Grasshopper's **Member Index**, and take the value at that index with **List Item**.

Press **Refresh** to read the model again after attributes have changed.

## Inputs

| Name | Nick | Description |
|---|---|---|
| GUID | ID | ID of a Rhino object (the **Guid** output of Reference by Layer or Reference by Color). |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Keys | Key | Attribute names, for example `Floor`, `Type`. |
| Values | Val | Attribute values, in the same order as the keys. |
| Referenced Layer | Ref | Full layer path of the object. |
