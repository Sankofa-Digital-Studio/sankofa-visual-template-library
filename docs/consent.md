# Consent Manager in Studio

Use the approved private @sankofa/ui archive and its React and React DOM peers (18+). Import styles once at the app root. Never publish the archive publicly. The example in examples/ui-consumer/App.jsx uses memory only.

```jsx
import { ConsentManager } from '@sankofa/ui';
import '@sankofa/ui/styles.css';

export function StudioPrivacy({ preferences, services }) {
  async function save(record) {
    // Disable revoked services even if persistence fails.
    services.stopDisallowed(record.purposes);
    await preferences.persist(record);
    preferences.setConfirmed(record);
    services.startAllowed(record.purposes);
  }
  return <ConsentManager projectId="studio" projectName="Sankofa Digital Studio"
    policyVersion="1" privacyUrl="/privacy" variant="banner"
    loading={preferences.loading} offline={preferences.offline}
    value={preferences.confirmed} onDecision={save} onWithdraw={save}
    categories={[
      { id: 'core', required: true, label: 'Essential functionality', description: 'Keep your session active.' },
      { id: 'analytics', label: 'Usage analytics', description: 'Count visits to improve the site.' }
    ]} />;
}
```

The services and preferences objects are host adapters. Replace example purposes and route with reviewed Studio content. Mount once near the footer, outside forms. Keep Manage preferences reachable after a decision. Use host layout for sticky positioning and reserve space so focus remains visible.

## Behaviour

- Loading, missing, invalid, foreign or outdated records must keep optional services off before scripts load. Validate the full schema, project, version and purpose set in the host. Bump policyVersion when purposes change. Remount on identity changes.
- Pending banner offers equal accept and reject controls. Modal and drawer open on request. Inline displays the editor immediately. Escape and closing discard edits. Required rows are locked. Supply details for data collected and retention. Localise labels using the keys in ConsentManager.jsx and set locale for language metadata.
- The callback receives schemaVersion 1.0, projectId, policyVersion, decision, purposes, recordedAt (UTC) and source (variant). Decisions are accepted, rejected, custom or withdrawn. Partial revocation uses onDecision. Full withdrawal uses onWithdraw when supplied, otherwise onDecision.
- Saving blocks duplicate submissions. Resolve only after persistence and update value. Reject to announce an error and allow retry. Optional onError receives the error. Do not log personal information. The UI performs no I/O.
- Offline blocks new grants. Support durable local withdrawal and reconcile on reconnect before restoring services. Keep a local denial if remote writes fail. Scope storage by user and project and prevent stale writes after sign-out.
- For one-time exports use a separate, initially unchecked purpose and act only on an explicit affirmative submission for that transaction. Never authorise exports from a stored website preference.

## Verification

Run npm ci, npm run ui:check, npm run ui:verify, npm test, npm run test:legal, npm run build, npm run docs:build and npm run test:browser. The isolated check renders the packed component and bundles the example with package CSS.

In the showcase test 320, 375, 430 and 1280 px, keyboard traversal, focus return, screen reader announcements and 200% zoom. In Studio verify no optional network activity before consent, after refusal, withdrawal, policy change or failed grant. Reload after each decision and confirm only the saved purposes run.
