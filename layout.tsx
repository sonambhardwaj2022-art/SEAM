import './globals.css';
import type { Metadata } from 'next';
export const metadata:Metadata={title:'SEAM — Your Wardrobe, Working Smarter',description:'The wardrobe operating system for professional women.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
