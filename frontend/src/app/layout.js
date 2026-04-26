export const metadata = {
  title: "Kafi's World",
  description: "Production Ready SaaS Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        {children}
      </body>
    </html>
  );
}