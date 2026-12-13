import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({ PUBLIC_PLAUSIBLE_ENABLED: { public: true, static: true } });
