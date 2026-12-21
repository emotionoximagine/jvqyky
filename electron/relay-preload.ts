// free signals: https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron';

ipcRenderer.on('relay:socket', (event, url: string) => {
  window.postMessage({ type: 'openterm-socket', url }, '*', event.ports);
});
