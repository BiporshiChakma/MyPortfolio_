
// import type { Metadata } from "next";
// import { Inter, Poppins } from "next/font/google";
// import "./globals.css";

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
// });

// const poppins = Poppins({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700", "800"],
//   variable: "--font-poppins",
// });

// export const metadata: Metadata = {
//   title: "Biporshi Chakma | Web Developer",
//   description: "Personal portfolio of Biporshi Chakma",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
//       <body>{children}</body>
//     </html>
//   );
// }



import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Biporshi Chakma | Web Developer",
  description: "Personal portfolio of Biporshi Chakma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <SmoothScroll/>
        {children}
      </body>
    </html>
  );
}
