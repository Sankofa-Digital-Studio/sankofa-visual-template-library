import React from 'react';
import { expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { TopicBrowser } from '../components';

it('pages through a topic and returns the selected item', () => {
  const select = vi.fn();
  const items = ['One','Two','Three'].map(title => ({id:title,title}));
  render(<TopicBrowser groups={[{id:'a',label:'First',items},{id:'b',label:'Second',items:[]}]} onSelect={select}/>);
  fireEvent.click(screen.getByLabelText('Next page'));
  expect(screen.getByText('Page 2 of 2')).toBeTruthy();
  fireEvent.click(screen.getByText('Three'));
  expect(select).toHaveBeenCalledWith(items[2]);
  fireEvent.click(screen.getByText('Second'));
  expect(screen.queryByText('One')).toBeNull();
});
