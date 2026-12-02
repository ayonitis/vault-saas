"use client";

import { dismissStorageRecovery, useStorageFeedback } from "@/lib/storage-feedback";

export function StorageNotice() {
  const { recovery, readFailed, writeFailed } = useStorageFeedback();
  const accessMessage = readFailed
    ? "Vault can’t read some saved demo data in this browser. Default demo data may be shown, and changes may not persist after refresh."
    : writeFailed
      ? "Vault couldn’t save some demo changes in this browser. Unsaved changes may be lost after refresh."
      : "";

  return <div className="dash-storage-feedback">
    <div className="dash-storage-message" role="status" aria-atomic="true">
      {recovery && <p>Some locally saved demo data couldn’t be read. Vault may have restored default demo data. You may need to recreate affected changes.</p>}
      {accessMessage && <p>{accessMessage}</p>}
    </div>
    {recovery && <button type="button" onClick={dismissStorageRecovery}>Dismiss recovery notice</button>}
  </div>;
}
