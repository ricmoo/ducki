#!/usr/bin/env node
import { join } from "path";
import { Script } from "./script.js";
import { version } from "./path.js";
const argv = process.argv.slice(2);
// No folder specified; use current folder
if (argv.length === 0) {
    argv.push(".");
}
(async function () {
    console.log("");
    console.log("    __                                      ");
    console.log(`  <(o )___  DucKi (v${version})           `);
    console.log("   ( ._> /                                  ");
    console.log("--~~~~~~~~~----------------------------------");
    for (const path of argv) {
        try {
            const script = new Script(join(path, "ducki.js"));
            console.log(` Project Name: ${script.project.projectName} `);
            console.log(` Project File: ${script.project.projectFilename} `);
            console.log("");
            await script.run();
            console.log("");
        }
        catch (e) {
            console.log(`Error: ${e.message} (${path})`);
        }
    }
})();
//# sourceMappingURL=cli.js.map