import './globals.css';

export const metadata = {
  title: 'Alger Da Costa | Software Engineer',
  description: 'Portfolio of Alger Da Costa – software engineer focused on cloud, Android, and emerging tech.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="body">
        {children}
      </body>
    </html>
  );
}
