import Header from "../components/layouts/Header";
import "./globals.css";
import localFont from "next/font/local";
import StoreProvider from "./StoreProvider";




const jakarta = localFont({
  src: [
    {
      path: "./fonts/PlusJakartaSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
     
  ],
  variable: "--font-jakarta",
  
});


const nexa = localFont({
  src: [
    {
      path: "./fonts/NexaLight.otf",
      weight: "300",
      style: "normal",
    },
  ],
   variable: "--font-nexa",
  
});



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${nexa.variable}`}>
      <body className="antialiased">
          <StoreProvider>
            <Header/>
            {children}
          </StoreProvider>
      </body>
    </html>
  );
}





