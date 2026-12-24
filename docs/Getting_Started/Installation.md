# Installation

OrangoPlan runs on Rhino 7 and Rhino 8 for Windows. The way to install it depends on your Rhino version.

## Rhino 8

1. In Rhino, run the `_PackageManager` command.
2. Search for **orangoplan** and click **Install**.
3. Restart Rhino.

![Package Manager](../assets/Sc_Package.png "Package Manager")

## Rhino 7

For Rhino 7, download OrangoPlan from Food4Rhino.

1. Open the [OrangoPlan page on Food4Rhino](https://www.food4rhino.com/en/app/orangoplan) and download the zip for Rhino 7.
2. Right-click the zip, choose **Properties**, tick **Unblock** if it is shown, and click **OK**.
3. In Grasshopper, open **File > Special Folders > Components Folder**.
4. Unzip the file into that folder. Keep all files together; the `.gha` needs the `.dll` files next to it.
5. Restart Rhino.

## After Installing

The **OPlan** tab appears in Grasshopper. To try it out, download the [Tutorial Files](../Help/Tutorial_Files.md). The tutorial model is a Rhino 8 file, so Rhino 7 cannot open it.

## System Requirements

- Windows 10 / 11
- Rhino 7 or Rhino 8, with Grasshopper (included with Rhino)
- At least 8 GB RAM; 16 GB is recommended for large models

A spreadsheet editor and GIS software are useful for preparing CSV and GeoJSON data, but are not required.
