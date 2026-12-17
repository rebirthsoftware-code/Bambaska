/** Chrome's "install this app" event, kept until the person asks for it. */
type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

let pending: InstallEvent | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((fn) => fn());

/** Registered from the tab bar, which is on screen on every panel page. */
export function captureInstallPrompt() {
  const onPrompt = (event: Event) => {
    event.preventDefault();
    pending = event as InstallEvent;
    emit();
  };
  const onInstalled = () => {
    pending = null;
    emit();
  };
  window.addEventListener("beforeinstallprompt", onPrompt);
  window.addEventListener("appinstalled", onInstalled);
  return () => {
    window.removeEventListener("beforeinstallprompt", onPrompt);
    window.removeEventListener("appinstalled", onInstalled);
  };
}

export const subscribeInstall = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};
export const canInstall = () => pending !== null;

export async function install() {
  const event = pending;
  if (!event) return;
  pending = null;
  emit();
  await event.prompt();
}
