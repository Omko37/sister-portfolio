import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Portfolio | Graphic Designer",
  description: "Advanced graphic design portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-100">
        <Navbar />
        <div className="pt-24">{children}</div>
      </body>
    </html>
  );
}
