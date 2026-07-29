import { Rajdhani, Share_Tech_Mono } from 'next/font/google';
import './globals.css';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Loader from './components/Loader/Loader';

const rajdhani = Rajdhani({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-display',
});

const rajdhaniBody = Rajdhani({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-body',
});

const shareTechMono = Share_Tech_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata = {
  title: 'STUDIO XENO — Game Assets · Cinematic VFX · 3D Worlds',
  description: 'STUDIO XENO is a next-gen creative studio specializing in game-ready 3D assets, cinematic VFX, and experimental visual storytelling for game developers and filmmakers.',
  keywords: ['game-ready assets', 'VFX studio', '3D assets for Unreal Engine', 'cinematic visual effects studio', 'game development studio', 'Houdini VFX', 'Blender 3D'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${rajdhani.variable} ${rajdhaniBody.variable} ${shareTechMono.variable}`}>
      <body>
        <Loader />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
