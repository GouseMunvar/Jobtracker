import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Inter } from 'next/font/google';
import Providers from "./Redux/providers";
import Sessionprovider from "./Providers/SessionProvider";
const inter = Inter({ subsets: ['latin'] });


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
       <Providers>
        <Sessionprovider>
           {children}
        </Sessionprovider>
         
       </Providers>
         
       
      </body>
    </html>
  );
}