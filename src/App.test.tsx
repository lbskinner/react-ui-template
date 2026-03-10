import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App', () => {
  it('renders home page by default', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /home/i })).toBeInTheDocument();
    expect(screen.getByText(/welcome to the ui template/i)).toBeInTheDocument();
  });

  it('shows About page when navigating via link', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('link', { name: /about/i }));

    expect(screen.getByRole('heading', { name: /about/i })).toBeInTheDocument();
    expect(screen.getByText(/lightweight react ui template with typescript/i)).toBeInTheDocument();
  });

  it('shows Home page when clicking Home link from About', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('link', { name: /about/i }));
    expect(screen.getByRole('heading', { name: /about/i })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /home/i }));
    expect(screen.getByRole('heading', { name: /home/i })).toBeInTheDocument();
  });
});
