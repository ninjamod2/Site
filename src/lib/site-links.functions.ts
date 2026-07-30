import { createServerFn } from "@tanstack/react-start";

// Telegram invite/contact links are NOT publicly readable in the database.
// They are served through this server function so anonymous API clients can't
// enumerate them from the settings table.
export const getSiteLinks = createServerFn({ method: "GET" }).handler(async () => {
  const { fetchSiteLinks } = await import("./site-links.server");
  return fetchSiteLinks();
});
