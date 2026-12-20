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

it('opens asynchronously loaded groups, supports deliberate collapse and recovers from removed groups', () => {
  const select = vi.fn();
  const { rerender } = render(<TopicBrowser groups={[]} onSelect={select}/>);
  const first = {id:'first',label:'First topic',items:[{id:'typing',title:'Typing',icon:'typing'}]};
  const second = {id:'second',label:'Second topic',items:[{id:'doc',title:'Documents',icon:'documents'}]};
  rerender(<TopicBrowser groups={[first,second]} onSelect={select}/>);
  expect(screen.getByRole('button',{name:'First topic'})).toHaveAttribute('aria-expanded','true');
  fireEvent.click(screen.getByRole('button',{name:'First topic'}));
  expect(screen.getByRole('button',{name:'First topic'})).toHaveAttribute('aria-expanded','false');
  fireEvent.click(screen.getByRole('button',{name:'Second topic'}));
  rerender(<TopicBrowser groups={[first]} onSelect={select}/>);
  expect(screen.getByRole('button',{name:'First topic'})).toHaveAttribute('aria-expanded','true');
});

it('keeps off-page controls inert and clamps after data shrinks', () => {
  const select = vi.fn();
  const items = ['One','Two','Three','Four','Five'].map(title => ({id:title,title}));
  const group = {id:'g',label:'Topic',items};
  const {rerender}=render(<TopicBrowser groups={[group]} onSelect={select}/>);
  expect(screen.getByText('Three').closest('[data-topic-page]')).toHaveAttribute('inert');
  fireEvent.keyDown(screen.getByRole('region',{name:'Topic pages'}),{key:'ArrowRight'});
  expect(screen.getByText('Page 2 of 3')).toBeTruthy();
  expect(screen.getByText('Three').closest('[data-topic-page]')).not.toHaveAttribute('inert');
  fireEvent.click(screen.getByLabelText('Next page'));
  expect(screen.getByText('Page 3 of 3')).toBeTruthy();
  rerender(<TopicBrowser groups={[{...group,items:items.slice(0,3)}]} onSelect={select}/>);
  expect(screen.getByText('Page 2 of 2')).toBeTruthy();
  expect(screen.getByLabelText('Next page')).toBeDisabled();
  fireEvent.click(screen.getByRole('button',{name:'Three'}));
  expect(select).toHaveBeenCalledWith(items[2]);
});
