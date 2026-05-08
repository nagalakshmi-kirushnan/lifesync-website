import Button from '../components/Button.jsx';
import Input from '../components/Input.jsx';
import lifeSyncLogo from '../assets/lifesync-logo.svg';

function LoginPage({ onLogin }) {
  function handleSubmit(event) {
    event.preventDefault();
    onLogin();
  }

  return (
    <main className="login-screen">
      <section className="login-visual" aria-label="LifeSync preview">
        <div className="logo-stage">
          <img className="hero-logo" src={lifeSyncLogo} alt="LifeSync logo" />
        </div>
      </section>

      <section className="login-card">
        <p className="eyebrow">Shared life dashboard</p>
        <h1>Welcome to LifeSync</h1>
        <p className="login-copy">
          Keep goals, study plans, conversations, and job applications in one calm space.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          <Input
            label="Email"
            name="email"
            placeholder="you@example.com"
            type="email"
            defaultValue="aarav@example.com"
          />
          <Input
            label="Password"
            name="password"
            placeholder="Enter password"
            type="password"
            defaultValue="lifesync"
          />
          <Button type="submit">Login</Button>
        </form>

        <p className="signup-copy">
          New here? <a href="#signup">Create an account</a>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;
