# Edit Object Attributes

![Edit Object Attributes](../assets/Utility/U_Edit_Object_Attributes.png){ width="40" }

Edit Object Attributes writes attribute text (user text) onto Rhino objects, for example a plot number on every plot.

## How It Works

Nothing is written while you build the definition: the status shows *Ready* and the number of keys. Press the button on the component to write the keys and values onto the objects. An existing key gets the new value; other keys stay as they are.

Each object gets the list of keys and the list of values of its own branch. The two lists must have the same length.

!!! warning "Give every object its own branch"
    To write a different value onto every object, graft the **ID** input and give **Values** one branch per object. If the IDs stay in one flat list against many branches of values, every branch is written onto every object, which is slow and leaves every object with the last value.

## Inputs

| Name | Nick | Description |
|---|---|---|
| GUID | ID | ID of the Rhino object to write to. |
| Keys | K | Attribute names. |
| Values | V | Attribute values, in the same order as the keys. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Status | Stat | What happened: ready, written, or why it failed. |
