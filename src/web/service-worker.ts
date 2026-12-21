// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function registerServiceWorker(): void {
  if (import.meta.env.DEV || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch((error: Error) => console.warn(`Offline support is off: ${error.message}`));
  });
}
