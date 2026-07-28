import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppToaster from "@/components/AppToaster";

export const metadata = {
  title: "Hearthlane | Premium Tenant Landlord Matching",
  description: "A refined housing marketplace connecting excellent tenants with thoughtful landlords."
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="font-sans antialiased">
          <Navbar />
          <main>{children}</main>
          <Footer />
          <AppToaster />
        </body>
      </html>
    </ClerkProvider>
  );
}
