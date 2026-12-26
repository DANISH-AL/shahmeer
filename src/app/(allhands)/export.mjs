// The isolated route also serves as the entry point of this standalone export.
import { copyFile } from "node:fs/promises";
await copyFile("out/templates/allhands/index.html", "out/index.html");
