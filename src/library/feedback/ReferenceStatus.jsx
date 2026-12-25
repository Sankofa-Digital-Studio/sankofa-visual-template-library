export function ReferenceStatus({ status, description, actions, label = 'Reference status' }) {
  return (
    <section className="sk-reference-status" aria-label={label}>
      <div>
        <strong role="status">{status}</strong>
        {description && <p>{description}</p>}
      </div>
      {actions && <div className="sk-reference-status__actions">{actions}</div>}
    </section>
  );
}
