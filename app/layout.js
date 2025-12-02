import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-light d-flex flex-column min-vh-100">

        <Navbar />

        <main className="container py-4 flex-grow-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
