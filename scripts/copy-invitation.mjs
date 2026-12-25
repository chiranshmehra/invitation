// Gives each invitation its own folder, e.g. /invitation/vanshika-invitatioin/
// Every page loads the same built app; it reads its own content from the URL.
import { copyFileSync, mkdirSync } from "node:fs";

const invitations = ["vanshika-invitatioin"];

for (const slug of invitations) {
  mkdirSync(`dist/${slug}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${slug}/index.html`);
}
