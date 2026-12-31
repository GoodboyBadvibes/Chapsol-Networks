import type { Metadata } from 'next';
import './globals.css';
import Nav from './components/Nav';
import 'remixicon/fonts/remixicon.css';
export const metadata: Metadata = { title: 'Chapsol Networks | Software, Connectivity & ICT Solutions', description: 'Software development, communications and networking, ICT integration, and technology advisory. Connect your next ambition with Chapsol Networks.' };
export default function RootLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) { return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><Nav /><div id="main-content">{children}</div></body></html>; }
