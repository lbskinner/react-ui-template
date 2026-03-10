import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { PageLayout } from './PageLayout';

function TestOutletContent() {
  return <div>Outlet content</div>;
}

describe('PageLayout', () => {
  it('renders nav links to Home and About', () => {
    render(
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<PageLayout />}>
            <Route index element={<TestOutletContent />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /about/i })).toHaveAttribute('href', '/about');
  });

  it('renders outlet content', () => {
    render(
      <MemoryRouter>
        <Routes>
          <Route path="/" element={<PageLayout />}>
            <Route index element={<TestOutletContent />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Outlet content')).toBeInTheDocument();
  });
});
