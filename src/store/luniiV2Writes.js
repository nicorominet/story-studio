import { KEYS, read as readSetting, write as writeSetting, remove as removeSetting } from './persistentSettings.js';

/**
 * Experimental "write to a Lunii V2" setting. Saved here, enforced by the
 * engine: it starts disabled at every launch until `applyLuniiV2Writes`
 * sends the saved value, so a failure to send keeps the V2 read-only.
 */
export function loadLuniiV2WritesPref() {
  try { return readSetting(KEYS.LUNII_V2_WRITES) === '1'; }
  catch { return false; }
}

export function saveLuniiV2WritesPref(enabled) {
  try {
    if (enabled) writeSetting(KEYS.LUNII_V2_WRITES, '1');
    else removeSetting(KEYS.LUNII_V2_WRITES);
  } catch { /* the engine keeps its current value */ }
}

export async function applyLuniiV2Writes(enabled, invoke = null) {
  const call = invoke ?? (await import('@tauri-apps/api/core')).invoke;
  await call('lunii_set_v2_writes', { enabled: !!enabled });
}
