import { render, screen } from '@testing-library/react';
import App from './App';

test('renders top dishes section', () => {
  render(<App />);
  const heading = screen.getByText(/Top 10 dishes today/i);
  expect(heading).toBeInTheDocument();
});
