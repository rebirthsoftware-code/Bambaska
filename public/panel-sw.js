/* Service worker of the panel app. Its one job is notifications: it shows the
   ones the site sends and opens the panel when one is tapped. It caches nothing. */

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) =>
  event.waitUntil(self.clients.claim()),
);

self.addEventListener("push", (event) => {
  let message = {};
  try {
    message = event.data ? event.data.json() : {};
  } catch {
    // An unreadable message still has to show something: browsers require it.
  }
  event.waitUntil(
    self.registration.showNotification(message.title || "Bambaşka Panel", {
      body: message.body || "",
      icon: "/panel/icon-192.png",
      badge: "/panel/badge-96.png",
      tag: message.tag,
      data: { url: message.url || "/admin" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(
    (event.notification.data && event.notification.data.url) || "/admin",
    self.location.origin,
  ).href;
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then(async (windows) => {
        const panel = windows.find((w) =>
          new URL(w.url).pathname.startsWith("/admin"),
        );
        if (!panel) return self.clients.openWindow(url);
        await panel.focus();
        return panel.navigate ? panel.navigate(url) : undefined;
      }),
  );
});
