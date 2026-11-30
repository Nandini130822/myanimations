import './globals.css';

export const metadata = {
  title: 'Art Journal — Nature Images · Smooth Bounce',
  description: 'Infinite grid of artworks with 3D tilt and smooth bounce',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Space+Mono:wght@400;700&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}