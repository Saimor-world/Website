import type { Metadata } from 'next';
import '@/components/vollmacht/vollmacht.css';

export const metadata: Metadata = { title: { absolute: 'Vollmacht' }, robots: { index: false, follow: false, noarchive: true } };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
