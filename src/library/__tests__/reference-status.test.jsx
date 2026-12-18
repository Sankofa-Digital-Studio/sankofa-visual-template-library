import { expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ReferenceStatus } from '../feedback/ReferenceStatus';

it('announces a changed decision and delegates actions to the host', () => {
  const open = vi.fn();
  const { rerender } = render(
    <ReferenceStatus status="Draft" actions={<button type="button" onClick={open}>View draft</button>} />
  );
  expect(screen.getByRole('region', { name: 'Reference status' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'View draft' }));
  expect(open).toHaveBeenCalledOnce();
  rerender(<ReferenceStatus status="Reviewed" />);
  expect(screen.getByRole('status')).toHaveTextContent('Reviewed');
  expect(screen.queryByRole('button')).toBeNull();
});
