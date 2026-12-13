import { promises as fs } from "fs";
import path from "path";

import matter from "gray-matter";

import { parseMarkdown } from "./markdown";
import type { OpensourceData, OpensourceProject } from "./types";

const dataOpensourcePath = path.join(process.cwd(), "data", "opensource");

async function findAllOpensourceProjects(): Promise<string[]> {
  return (await fs.readdir(dataOpensourcePath)).filter((file) => file.endsWith(".md"));
}

async function getOpenSourceData(file: string): Promise<OpensourceProject> {
  const dataProjectPath = path.join(dataOpensourcePath, file);
  const fileContent = await fs.readFile(dataProjectPath, "utf8");

  const { content, data: meta } = matter(fileContent);
  const [, pos, slug] = /^(\d+)-(.+)\.md$/.exec(file) as RegExpExecArray;

  const markdown = await parseMarkdown(content);

  return {
    slug,
    pos: parseInt(pos, 10),

    meta: meta as OpensourceProject["meta"],
    markdown,
  };
}

export async function loadOpensourceData(): Promise<OpensourceData> {
  const projectFiles = await findAllOpensourceProjects();
  const data = await Promise.all(projectFiles.map((file) => getOpenSourceData(file)));

  return {
    projects: data.sort(({ pos: posA }, { pos: posB }) => posB - posA),
  };
}
