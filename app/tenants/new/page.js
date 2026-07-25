import Link from 'next/link';
import NewTenantForm from './NewTenantForm';

export default function NewTenantPage({ searchParams }) {
  return (
    <>
      <header className="top">
        <h1>New tenant</h1>
        <Link className="btn secondary" href="/tenants">Cancel</Link>
      </header>

      <div className="wrap">
        <NewTenantForm error={searchParams?.error} />
      </div>
    </>
  );
}
