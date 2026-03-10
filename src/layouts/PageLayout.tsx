import { Outlet, Link } from 'react-router-dom';

export function PageLayout() {
  return (
    <div className="layout">
      <header className="layout-header">
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <main className="layout-main">
        <Outlet />
      </main>
    </div>
  );
}
