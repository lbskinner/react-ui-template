import { Button } from '../components/Button';

export function Home() {
  return (
    <div>
      <h1>Home</h1>
      <p>Welcome to the UI template.</p>
      <Button onClick={() => window.alert('Clicked!')}>Click me</Button>
    </div>
  );
}
