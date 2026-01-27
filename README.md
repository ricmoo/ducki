DucKi
=====

A simple scripting language for interacting with KiCad, mostly for
the purpose of creating 3D renders, scheamtics, etc. for README files
in projects.


Usage
-----

```
/home/ricmoo/my-project> ducki [ folder ... ]
```

The DucKi configuration file is a normal JavaScript script which is run
in a VM with the `project` variable injected (see below for the API). The
`ducki.js` should be placed directly within a KiCad project folder.

All paths are relative to the location of the `ducki.js` file.

```javascript
// ducki.js

const params = {
  perspective: true,
  rotate: { x: -10, y: 10, z: 5 },
  size: { height: 512, width: 1024 },
  zoom: 1.5
};


// Render Front
project.render("output/render-front.jpg", params);

// Flip the board 180 degress
params.rotate.y += 180;

// Render Back
project.render("output/render-back.jpg", params);


// Plot all schematics
project.plot("output/");


// Render fly-around GIF
project.flyaround("output/fly-around.gif", {
    perspective: true,
    rotate: { x: 0, y: 0, z: 0 },
    size: { width: 700, height: 350 },
    zoom: 1.2
});
```

Running the CLI from a project folder with no paths will default to `"."`.

```
/home/ricmoo/gremlin-device> ducki

    __
  <(o )___  DucKi (v0.0.5)
   ( ._> /
--~~~~~~~~~----------------------------------
 Project Name: gremlin-device
 Project File: gremlin-device.kicad_pro

   rendering:  output/head/render-front.jpg
   rendering:  output/head/render-back.jpg
   plotting:   output/head/sch.svg
   plotting:   output/head/sch-power.svg
   plotting:   output/head/sch-mcu.svg
   plotting:   output/head/sch-output.svg
   plotting:   output/head/sch-input.svg
   plotting:   output/head/sch-secure.svg
   rendering:  output/head/fly-around.gif
```


API
---

```
interface XYZ {
  x?: number;
  y?: number;
  z?: number;
}

interface Size {
  height?: number,
  width?: number
}

interface FlyAroundOptions {
    perspective?: boolean;
    zoom?: number,
    rotate?: XYZ,
    size?: Size
}

interface PlotOptions {
}

interface RenderOptions {
    perspective?: boolean,
    zoom?: number,
    rotate?: XYZ,
    size?: Size
}


// The full path to the KiCad CLI
project.cmd

// The full path to the project
project.projectFolder

// The project name (e.g. "firefly-gremlin")
project.projectName

// The project filename (e.g. "firefly-gremlin.kicad_pro")
project.projectFilename

// The project PCB filename (e.g. "firefly-gremlin.kicad_pcb")
project.pcbFilename

// The project root schematic filename (e.g. "firefly-gremlin.kicad_sch")
project.schFilename

// Plots all sheets to folder.
project.plot(folder, plotOptions)

// Renders the 3D PCB model to filename.
project.render(filename, renderOptions)

// Renders an animated GIF of the PCB to the filename.
project.flyaround(filename, flyAroundOptions)
```


Examples
--------

### Fly-Around

<p align="center">
  <img src="./gremlin/fly-around.gif" width="700" title="Fly-Around of Firefly Gremlin">
</p>

### Render

<p align="center">
  <img src="./gremlin/render-front.jpg" width="350" title="Front of Firefly Gremlin Device">
  <img src="./gremlin/render-back.jpg" width="350" alt="Back of Firefly Gremlin Device">
</p>

### Schematic

<p align="center">
  <img src="./gremlin/sch.svg" width="350" title="Schematic of Firefly Gremlin: Blocks">
  <img src="./gremlin/sch-mcu.svg" width="350" title="Schematic of Firefly Gremlin: MCU">
</p>


License
-------

MIT License.
