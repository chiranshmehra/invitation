// Gives each invitation its own folder, e.g. /invitation/chiransh-invitation/
import { copyFileSync, mkdirSync } from "node:fs";

const invitations = ["chiransh-invitation"];

for (const slug of invitations) {
  mkdirSync(`dist/${slug}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${slug}/index.html`);
}
