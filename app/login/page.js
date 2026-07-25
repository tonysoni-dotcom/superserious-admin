import { login } from '../../lib/actions';
import SubmitButton from '../../components/SubmitButton';

export default function LoginPage({ searchParams }) {
  return (
    <div className="wrap" style={{ maxWidth: 420, marginTop: 80 }}>
      <h1>Tenant Admin</h1>
      <p className="muted">Enter the admin token to continue.</p>
      <form action={login}>
        <label htmlFor="token">Admin token</label>
        <input id="token" name="token" type="password" autoFocus autoComplete="off" />
        {searchParams?.error ? <div className="err">Invalid token.</div> : null}
        <div style={{ marginTop: 16 }}>
          <SubmitButton pendingText="Signing in…">Sign in</SubmitButton>
        </div>
      </form>
    </div>
  );
}
