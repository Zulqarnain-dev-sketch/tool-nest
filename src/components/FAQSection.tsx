import { ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is image conversion safe?",
    answer: "Yes, absolutely. Our converter processes your images entirely within your web browser using client-side JavaScript. Your files are never uploaded to any server—they stay on your device throughout the entire process. When you close or refresh the page, all image data is automatically cleared from memory.",
  },
  {
    question: "Does converting reduce image quality?",
    answer: "It depends on the format. Converting to JPG uses lossy compression, which may slightly reduce quality (though it's often imperceptible at our 92% quality setting). Converting to PNG is lossless, meaning no quality is lost. WebP can be either lossy or lossless—our tool uses lossy compression that balances quality and file size excellently. Converting between formats may cause minimal quality differences, but for most use cases, the results are visually identical to the original.",
  },
  {
    question: "Which format is best for websites?",
    answer: "WebP is generally the best choice for websites in 2024. It offers superior compression (25-35% smaller files than JPG) while maintaining excellent quality, and all modern browsers support it. If you need to support very old browsers, use JPG for photos and PNG for graphics with transparency. Many websites now serve WebP with JPG/PNG fallbacks for maximum compatibility.",
  },
  {
    question: "Why would I convert JPG to PNG?",
    answer: "Converting JPG to PNG is useful when you need to edit an image without further quality loss (PNG is lossless), when you're adding the image to a document or presentation that handles PNG better, or when you want to preserve quality for archival purposes. Note that converting from JPG won't restore quality lost during the original JPG compression.",
  },
  {
    question: "What's the maximum file size I can convert?",
    answer: "There's no hard limit set by our tool since everything processes in your browser. However, very large images (over 20-30MB) may cause your browser to slow down or crash depending on your device's available memory. For most typical use cases—web images, social media photos, and document graphics—you'll have no issues at all.",
  },
  {
    question: "Can I convert multiple images at once?",
    answer: "Currently, our tool processes one image at a time to keep things simple and fast. For batch conversion needs, you'd need to convert each image individually. We're considering adding batch processing in a future update based on user feedback.",
  },
  {
    question: "Why is my PNG file so much larger than the JPG?",
    answer: "PNG uses lossless compression, which preserves every pixel of information, resulting in larger files—especially for photographs with many colors and gradients. JPG's lossy compression deliberately discards data that's less noticeable to human eyes, creating much smaller files. If file size is a concern and you don't need transparency, WebP or JPG are better choices for photos.",
  },
  {
    question: "Do you store or access my images?",
    answer: "No, never. Your images are processed 100% client-side in your web browser. We have no server that receives or stores your files. We can't see, access, or save any images you convert. Your privacy is completely protected by design—not just by policy.",
  },
];

const FAQSection = () => {
  // FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="section-padding bg-gradient-section">
      <div className="container-narrow">
        {/* Schema.org FAQ markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Got questions about image conversion? Find answers to the most common 
            questions about our tool and image formats.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card rounded-xl px-6 shadow-soft border-none"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
