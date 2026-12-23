# Match List Text

![Match List Text](../assets/Utility/U_Match_List_Text.png){ width="40" }

Match List Text checks, item by item, whether a text appears in a list of wanted values. For example: which buildings are *Housing* or *Commercial*?

## How It Works

Each text item is compared with the **Mask List**. A match must be exact (upper and lower case count). The tree structure stays the same:

- **Boolean Tree** is True where the item matches.
- **Matched Tree Result** holds the matching items, and an empty text where there is no match. When **Matches List** is connected, the item at the same place in that tree is taken instead, so you can pick, for example, the floor count of every matching building.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Text Tree | Text | Text to check. |
| Mask List | Mask | The wanted values. |
| Matches List | M | Optional. A tree in the same structure as Text Tree, to take values from. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Boolean Tree | Bool | True where the item matches. |
| Matched Tree Result | Matched Values | The matching values; empty text where there is no match. |
