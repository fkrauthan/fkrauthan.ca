import { loadProjectsPage } from "#lib/projectsPage.ts";

import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
  return await loadProjectsPage();
};
