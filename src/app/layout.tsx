import './globals.css';
import React from 'react';

export const metadata = {
  title: 'Sistema de Nóminas - Empresa de Asfalto',
  description: 'Control de Nóminas Multi-planta',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-slate-50 text-slate-900 font-sans antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}