import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import Header from '../../showcase/components/Header';
import { THEME_CONTRAST_SPEC, THEME_STORAGE_KEY } from '../../showcase/theme';

function relativeLuminance(hex) {
  const clean = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((offset) => {
    const channel = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg, bg) {
  const [l1, l2] = [relativeLuminance(fg), relativeLuminance(bg)].sort((a, b) => b - a);
  return (l1 + 0.05) / (l2 + 0.05);
}

beforeEach(() => {
  localStorage.clear();
  history.replaceState({}, '', '/');
  delete document.documentElement.dataset.theme;
});

describe('2026 showcase theme switcher', () => {
  it('defaults to spatial and switches themes with localStorage persistence', () => {
    render(<Header componentCount={63} />);

    const spatial = screen.getByRole('button', { name: 'Spatial' });
    const daylight = screen.getByRole('button', { name: 'Daylight' });
    const executive = screen.getByRole('button', { name: 'Executive' });

    expect(spatial).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.dataset.theme).toBe('spatial');

    fireEvent.click(daylight);
    expect(daylight).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.dataset.theme).toBe('daylight');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('daylight');

    fireEvent.click(executive);
    expect(executive).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.dataset.theme).toBe('executive');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('executive');
  });

  it('supports valid ?theme= overrides and rejects unknown values', () => {
    history.replaceState({}, '', '/?theme=executive');
    const { unmount } = render(<Header componentCount={63} />);
    expect(document.documentElement.dataset.theme).toBe('executive');
    unmount();

    history.replaceState({}, '', '/?theme=invalid-preset');
    delete document.documentElement.dataset.theme;
    render(<Header componentCount={63} />);
    expect(document.documentElement.dataset.theme).toBe('spatial');
  });

  it('maintains WCAG 2.2 AA (>= 4.5:1) contrast across every theme token pair', () => {
    for (const { theme, pair, fg, bg } of THEME_CONTRAST_SPEC) {
      expect(contrastRatio(fg, bg), `${theme} — ${pair} (${fg} on ${bg})`).toBeGreaterThanOrEqual(4.5);
    }
  });
});
