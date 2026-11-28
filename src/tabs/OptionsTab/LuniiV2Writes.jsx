import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Toggle } from '../../components/common/Toggle.jsx';
import { useErrorDialog } from '../../components/common/Dialog.jsx';
import { presentCatalogueError } from '../../store/catalogue/catalogueApi.js';
import { applyLuniiV2Writes, loadLuniiV2WritesPref, saveLuniiV2WritesPref } from '../../store/luniiV2Writes.js';
import { reinspectLuniiDevices } from '../../hooks/useLuniiDevices.js';

/** Experimental: allow writing to a Lunii V2 (off by default). */
export function LuniiV2Writes({ apply = applyLuniiV2Writes, reinspect = reinspectLuniiDevices }) {
  const { t } = useTranslation('settings');
  const { showErrorDialog } = useErrorDialog();
  const [enabled, setEnabled] = useState(() => loadLuniiV2WritesPref());
  const [busy, setBusy] = useState(false);
  async function change(value) {
    setBusy(true);
    try {
      await apply(value);
      saveLuniiV2WritesPref(value);
      setEnabled(value);
      reinspect();
    } catch (error) { showErrorDialog(presentCatalogueError(error)); }
    finally { setBusy(false); }
  }
  return <div className="opts-row">
    <div className="opts-row-info">
      <div className="opts-row-label">{t('catalogue:preferences.lunii.v2Writes')}</div>
      <div className="opts-row-sub">{t('catalogue:preferences.lunii.v2WritesDescription')}</div>
    </div>
    <Toggle on={enabled} disabled={busy} onChange={value => void change(value)} ariaLabel={t('catalogue:preferences.lunii.v2Writes')} />
  </div>;
}
