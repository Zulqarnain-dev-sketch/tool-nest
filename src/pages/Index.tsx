import { Helmet } from "react-helmet-async";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ImageConverter from "@/components/ImageConverter";
import PdfConverter from "@/components/PdfConverter";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import EducationalContent from "@/components/EducationalContent";
import FAQSection from "@/components/FAQSection";
import FeedbackForm from "@/components/FeedbackForm";
import Footer from "@/components/Footer";

const Index = () => {
  // Schema.org WebApplication markup
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "ToolNest Image Converter",
    description: "Free online image converter. Convert images between JPG, PNG, and WebP formats instantly in your browser. No uploads, complete privacy.",
    url: "https://toolnest.com",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Convert JPG to PNG",
      "Convert PNG to JPG", 
      "Convert to WebP",
      "Client-side processing",
      "No file uploads",
      "Privacy protected",
    ],
  };

  return (
    <>
      <Helmet>
        <title>Free Image Converter - JPG, PNG, WebP | ToolNest</title>
        <meta
          name="description"
          content="Convert images between JPG, PNG, and WebP formats instantly. Free, secure, browser-based converter. No uploads, no sign-up required. Your files never leave your device."
        />
        <meta name="keywords" content="image converter, JPG to PNG, PNG to JPG, WebP converter, free image converter, online image converter, privacy image converter" />
        <link rel="canonical" href="https://toolnest.com" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Free Image Converter - JPG, PNG, WebP | ToolNest" />
        <meta property="og:description" content="Convert images between JPG, PNG, and WebP formats instantly. Free, secure, browser-based converter." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://toolnest.com" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Free Image Converter - JPG, PNG, WebP | ToolNest" />
        <meta name="twitter:description" content="Convert images between JPG, PNG, and WebP formats instantly. Free, secure, browser-based converter." />
        
        {/* Schema.org */}
        <script type="application/ld+json">
          {JSON.stringify(webAppSchema)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <ImageConverter />
          <div className="my-16">
            <Separator />
          </div>
          <PdfConverter />
          <HowItWorksSection />
          <EducationalContent />
          <FAQSection />
          <FeedbackForm />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
