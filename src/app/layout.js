import Navbar from "@/components/common/Navbar";
import "./globals.css";
import Footer from "@/components/common/Footer";

export const metadata = {
  title: "Chin-Wag",
  description: "Chin-Wag",
  images: ["/meta.png"],
  openGraph: {
    title: "Chin-Wag",
    description: "Chin-Wag",
    images: ["/meta.png"],
  },
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>
        <Navbar/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}
