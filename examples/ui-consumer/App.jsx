import { useState } from 'react';
import { ConsentManager, Button, Card, OperationalMetricStrip, ProgressBar } from '@sankofa/ui';
import '@sankofa/ui/styles.css';

export default function App() {
  const [record, setRecord] = useState(null);
  const [reviewed, setReviewed] = useState(2);

  return (
    <Card title="Daily dispatch review">
      <OperationalMetricStrip metrics={[{ id: 'dispatches', label: 'Dispatches reviewed', value: reviewed }]} />
      <ProgressBar label="Daily dispatch review" value={reviewed} max={5} showPercent />
      <Button disabled={reviewed >= 5} onClick={() => setReviewed(reviewed + 1)}>
        Confirm next review
      </Button>
      <ConsentManager projectId="studio-demo" policyVersion="1" value={record} onDecision={setRecord}
        categories={[{ id: 'analytics', label: 'Usage analytics', description: 'Count page visits.' }]} />
    </Card>
  );
}
