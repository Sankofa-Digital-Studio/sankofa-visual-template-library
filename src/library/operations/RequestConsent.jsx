import React, { useId } from "react";
export function RequestConsent({
  description, approveLabel, busy, actionClassName, onApprove, onDecline,
}) {
  const descriptionId = useId();

  return (
    <div role="group" aria-labelledby={descriptionId} className="space-y-2">
      <p id={descriptionId}>{description}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={actionClassName} disabled={busy} onClick={onApprove}>
          {approveLabel}
        </button>
        <button type="button" className={actionClassName} disabled={busy} onClick={onDecline}>
          Decline
        </button>
      </div>
    </div>
  );
}
