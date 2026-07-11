import './globals.css';

export const metadata = {
  title: 'Superserious — Tenant Admin',
  description: 'Tenant factory control plane',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
