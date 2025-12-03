import { render, screen } from '@testing-library/react';
import App from './App';

test('renders home page with welcome message', () => {
  render(<App />);
  const linkElement = screen.getByText(/las mejores telas/i);
  expect(linkElement).toBeInTheDocument();
});
