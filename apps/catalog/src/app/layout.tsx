import React from 'react';

export const metadata = {
  title: 'Enterprise Catalog',
  description: 'High performance product discovery',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'sans-serif', margin: 0, padding: '20px', backgroundColor: '#f9fafb' }}>
        <header style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '20px', marginBottom: '20px' }}>
          <h1 style={{ margin: 0, color: '#111827' }}>🏬 Monorepo Megastore — Catalog</h1>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}