// Centralized secrets/config for serverless functions.
//
// ✅ Recommended: set these values in Vercel Environment Variables
//    and REMOVE hard-coded keys before going public.
//
// This file supports both:
//   - process.env (preferred)
//   - fallback hard-coded values (your current setup)

const env = process.env || {};

function num(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export const KEYS = {
  pakasir: {
    project: env.PAKASIR_PROJECT || "NeruvaCloud",
    apiKey: env.PAKASIR_APIKEY || "7gUC6NhbzuJemeiV5lvI6RGH01tYcYlE",
    baseUrl: env.PAKASIR_BASEURL || "https://app.pakasir.com/api",
  },

  pterodactyl: {
    domain: env.PTERO_DOMAIN || "https://panelcloud.neruvacloud.my.id",
    apiKey: env.PTERO_APIKEY || "ptla_f0FGcIgDNFd7H5Nin181RK5EEvBOo3p15auaFWowUxB",
    clientKey: env.PTERO_CLIENTKEY || "ptlc_4BADHwcWRllN4XM42DuZKsCF5FEVcguKFuYmN35PrfX",
    egg: num(env.PTERO_EGG, 15),
    nestId: num(env.PTERO_NESTID, 5),
    locationId: num(env.PTERO_LOCATIONID, 1),

    // Optional overrides (leave empty to use defaults in code)
    // dockerImage: env.PTERO_DOCKER_IMAGE,
  },

  digitalocean: {
    apiKey: env.DO_APIKEY || "",
    region: env.DO_REGION || "sgp1",
    image: env.DO_IMAGE || "ubuntu-24-04-x64",
  },
};
