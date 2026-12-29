import type { Metadata } from "next";
import "./globals.css";
import Grainient from './components/Grainient';

export const metadata: Metadata = {
  title: "Playtime",
  description: "An iOS game launcher that tries not to suck",
  openGraph: {
    title: 'Playtime',
    description: 'An iOS game launcher that tries not to suck'
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta property="og:image" content="/favicon.ico"/>
        <link rel="preconnect" href="https://use.typekit.net"/>
        <link rel="stylesheet" href="https://use.typekit.net/taj5rlj.css" as="style"/>
      </head>
      <body>
      <div className='inset-0 fixed z-0 w-[100vw] h-[100vh] scale-110'>
        <Grainient
          colors={["#2a4e51","#cac8a4"]}
          angle={73}
          flow={0.8}
          silk={0.35}
          grainAmount={0.06}
          scale={1.55}
          grainSize={0.9}
          variation={11}
          stir={2}
          interactive={false}
          clickSwirl={false}
          intro={false}
      />
      </div>
        {children}
      </body>
    </html>
  );
}