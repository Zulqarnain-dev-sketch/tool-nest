import { useState } from "react";
import { Mail, Shield, FileText, Cookie, ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-wide py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About ToolNest</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              ToolNest provides free, privacy-focused online tools for everyday tasks. 
              Our image converter processes files entirely in your browser, ensuring 
              your data never leaves your device.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#converter" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Image Converter
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#learn" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Learn About Formats
                </a>
              </li>
              <li>
                <a href="#faq" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal & Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Dialog>
                  <DialogTrigger className="text-primary-foreground/70 hover:text-primary-foreground transition-colors flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Privacy Policy
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Privacy Policy</DialogTitle>
                    </DialogHeader>
                    <div className="prose-content text-sm">
                      <p><strong>Last Updated:</strong> {currentYear}</p>
                      <h4 className="font-semibold mt-4 mb-2">Data Collection</h4>
                      <p>ToolNest does not collect, store, or transmit any personal data or images you process using our tools. All image conversion happens entirely within your web browser using client-side JavaScript.</p>
                      <h4 className="font-semibold mt-4 mb-2">Image Processing</h4>
                      <p>When you use our image converter, your files are processed locally on your device. No image data is ever sent to our servers or any third party. When you close or refresh the page, all processed data is automatically cleared.</p>
                      <h4 className="font-semibold mt-4 mb-2">Cookies</h4>
                      <p>We may use essential cookies for basic site functionality. We do not use tracking cookies or third-party analytics that collect personal information.</p>
                      <h4 className="font-semibold mt-4 mb-2">Third-Party Services</h4>
                      <p>Our site may use third-party services for hosting and content delivery. These services may collect anonymous usage statistics. We do not share any personal information with third parties.</p>
                      <h4 className="font-semibold mt-4 mb-2">Contact</h4>
                      <p>For privacy-related inquiries, please contact us at toolnest@gmail.com</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </li>
              <li>
                <Dialog>
                  <DialogTrigger className="text-primary-foreground/70 hover:text-primary-foreground transition-colors flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Terms of Service
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Terms of Service</DialogTitle>
                    </DialogHeader>
                    <div className="prose-content text-sm">
                      <p><strong>Last Updated:</strong> {currentYear}</p>
                      <h4 className="font-semibold mt-4 mb-2">Acceptance of Terms</h4>
                      <p>By using ToolNest, you agree to these Terms of Service. If you do not agree, please do not use our services.</p>
                      <h4 className="font-semibold mt-4 mb-2">Service Description</h4>
                      <p>ToolNest provides free online tools including image format conversion. These tools are provided "as is" without warranties of any kind.</p>
                      <h4 className="font-semibold mt-4 mb-2">User Responsibilities</h4>
                      <p>You are responsible for ensuring you have the right to convert any images you process. Do not use our tools for illegal purposes or to process content that violates others' rights.</p>
                      <h4 className="font-semibold mt-4 mb-2">Limitation of Liability</h4>
                      <p>ToolNest is not liable for any damages arising from your use of our services. We do not guarantee uninterrupted or error-free operation.</p>
                      <h4 className="font-semibold mt-4 mb-2">Changes to Terms</h4>
                      <p>We may update these terms at any time. Continued use of our services constitutes acceptance of updated terms.</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </li>
              <li>
                <Dialog>
                  <DialogTrigger className="text-primary-foreground/70 hover:text-primary-foreground transition-colors flex items-center gap-2">
                    <Cookie className="w-4 h-4" />
                    Cookie Policy
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Cookie Policy</DialogTitle>
                    </DialogHeader>
                    <div className="prose-content text-sm">
                      <p><strong>Last Updated:</strong> {currentYear}</p>
                      <h4 className="font-semibold mt-4 mb-2">What Are Cookies</h4>
                      <p>Cookies are small text files stored on your device when you visit websites. They help websites remember your preferences and improve your experience.</p>
                      <h4 className="font-semibold mt-4 mb-2">Cookies We Use</h4>
                      <p><strong>Essential Cookies:</strong> Required for basic site functionality. These cannot be disabled.</p>
                      <p><strong>Analytics Cookies:</strong> Help us understand how visitors use our site. These collect anonymous data only.</p>
                      <h4 className="font-semibold mt-4 mb-2">Managing Cookies</h4>
                      <p>You can control cookies through your browser settings. Disabling certain cookies may affect site functionality.</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </li>
              <li>
                <a 
                  href="mailto:toolnest@gmail.com" 
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  toolnest@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm">
              © {currentYear} ToolNest. All rights reserved.
            </p>
            <p className="text-primary-foreground/60 text-xs">
              Built with privacy in mind. Your images never leave your device.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
