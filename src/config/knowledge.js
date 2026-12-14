import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const read = (name) =>
  fs.readFileSync(path.join(__dirname, "..", name), "utf-8");

const knowledge = read("knowledge.md");
const allAboutMe = read("allAboutMe.md");

const allKnowledge = `${knowledge}\n\n---\n\n${allAboutMe}`;

export default allKnowledge;
