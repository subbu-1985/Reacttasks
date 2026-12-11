import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders the counter dashboard', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /counter dashboard/i })).toBeInTheDocument();
  expect(screen.getByText('0')).toBeInTheDocument();
});

test('increments and resets the counter', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /increment/i }));
  expect(screen.getByText('1')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /reset/i }));
  expect(screen.getByText('0')).toBeInTheDocument();
});
