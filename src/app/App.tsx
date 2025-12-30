import { ThemeProvider } from "next-themes";
import { Helmet } from "react-helmet";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Packages } from "./components/Packages";
import { Amenities } from "./components/Amenities";
import { Gallery } from "./components/Gallery";
import { Reviews } from "./components/Reviews";
import { Offers } from "./components/Offers";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <>
        <Helmet>
          <title>Blueberry Farm & Resort - Luxury Resort in Karjat, Maharashtra</title>
          <meta
            name="description"
            content="Blueberry Farm & Resort in Mandavane, Karjat offers luxury AC rooms, swimming pool, events, and celebrations. Perfect for family vacations, corporate events & day picnics. Book now!"
          />
          <meta
            name="keywords"
            content="Blueberry Farm Resort, Karjat resort, luxury resort Maharashtra, day picnic Karjat, birthday celebration venue, corporate events Karjat, AC rooms resort, swimming pool resort"
          />
          <meta name="author" content="Blueberry Farm & Resort" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          
          {/* Open Graph / Facebook */}
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Blueberry Farm & Resort - Luxury Resort in Karjat" />
          <meta
            property="og:description"
            content="Experience luxury and nature at Blueberry Farm & Resort. Perfect for celebrations, events, and family getaways."
          />
          <meta property="og:image" content="https://images.unsplash.com/photo-1722409195473-d322e99621e3" />
          
          {/* Twitter */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Blueberry Farm & Resort - Luxury Resort in Karjat" />
          <meta
            name="twitter:description"
            content="Experience luxury and nature at Blueberry Farm & Resort. Perfect for celebrations, events, and family getaways."
          />
          
          {/* Schema.org markup for Google */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Resort",
              "name": "Blueberry Farm & Resort",
              "description": "Luxury resort in Karjat offering AC rooms, swimming pool, events, and celebrations",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Mandavane, Karjat",
                "addressRegion": "Maharashtra",
                "addressCountry": "India"
              },
              "telephone": "+918605957965",
              "priceRange": "₹₹",
              "amenityFeature": [
                { "@type": "LocationFeatureSpecification", "name": "Swimming Pool" },
                { "@type": "LocationFeatureSpecification", "name": "AC Rooms" },
                { "@type": "LocationFeatureSpecification", "name": "Restaurant" },
                { "@type": "LocationFeatureSpecification", "name": "Parking" },
                { "@type": "LocationFeatureSpecification", "name": "WiFi" }
              ]
            })}
          </script>
        </Helmet>

        <div className="min-h-screen bg-background">
          <Header />
          <main>
            <Hero />
            <About />
            <Packages />
            <Amenities />
            <Gallery />
            <Reviews />
            <Offers />
            <Contact />
          </main>
          <Footer />
          <WhatsAppFloat />
        </div>
      </>
    </ThemeProvider>
  );
}