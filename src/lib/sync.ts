// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { SyncApi } from '../../shared/sync';
import { createSyncClient } from './sync-client';
import { syncedStores, syncSources } from './sync-sources';

declare global {
  interface Window {
    sync: SyncApi;
  }
}

export const sync = window.sync;

const client = createSyncClient(sync, syncSources, syncedStores);

export const syncStore = client.store;

export const startSync = client.start;

export const requestSync = client.request;
