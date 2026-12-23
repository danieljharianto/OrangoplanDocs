# Interval Classifier

![Interval Classifier](../assets/Utility/U_Interval Classifier.png){ width="40" }

Interval Classifier divides the range of a list of numbers into equal classes, for example to make a legend for a colour gradient.

## How It Works

The range from the smallest to the largest number is divided into **n** classes of equal width. Each class is written as text, *lower–upper*, with one decimal, for example `0.0-12.5`.

## Inputs

| Name | Nick | Description |
|---|---|---|
| Numbers | N | The values to classify. |
| Interval Segments | n | Number of classes. Must be at least 1. |

## Outputs

| Name | Nick | Description |
|---|---|---|
| Max Value | Max | The largest number. |
| Min Value | Min | The smallest number. |
| Intervals | I | The classes as text, from low to high. |
