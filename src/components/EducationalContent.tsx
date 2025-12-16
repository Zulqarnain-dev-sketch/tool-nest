const EducationalContent = () => {
  return (
    <section id="learn" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
            Knowledge Base
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Understanding Image Formats
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Learn about the different image formats, their strengths, and when to use each one 
            for optimal results in your projects.
          </p>
        </div>

        <article className="prose-content">
          {/* JPG Section */}
          <h2 id="what-is-jpg">What is a JPG File?</h2>
          <p>
            JPG (or JPEG, which stands for <strong>Joint Photographic Experts Group</strong>) is one of the 
            most widely used image formats on the internet and has been since its introduction in 1992. The 
            format was specifically designed for compressing photographic images and continues to dominate 
            web photography today.
          </p>
          <p>
            JPG uses <strong>lossy compression</strong>, meaning it reduces file size by permanently 
            removing some image data that human eyes are less likely to notice. This makes JPG files 
            significantly smaller than uncompressed formats, which is why they're perfect for sharing 
            photos online and via email.
          </p>
          
          <h3>When to Use JPG</h3>
          <ul>
            <li><strong>Photographs and complex images</strong> with many colors and gradients</li>
            <li><strong>Website images</strong> where file size impacts loading speed</li>
            <li><strong>Social media uploads</strong> and photo sharing</li>
            <li><strong>Email attachments</strong> when you need smaller file sizes</li>
          </ul>

          <h3>JPG Limitations</h3>
          <p>
            JPG doesn't support transparency, so it's not suitable for logos or graphics that need to 
            blend with different backgrounds. Each time you edit and save a JPG file, some quality is 
            lost due to re-compression—a phenomenon called <strong>generation loss</strong>. For editing 
            purposes, always keep an original copy in a lossless format.
          </p>

          {/* PNG Section */}
          <h2 id="what-is-png">What is PNG and When to Use It?</h2>
          <p>
            PNG (Portable Network Graphics) was created in 1996 as an improved, patent-free alternative 
            to the GIF format. Unlike JPG, PNG uses <strong>lossless compression</strong>, which means 
            no image quality is sacrificed when the file is compressed.
          </p>
          <p>
            The standout feature of PNG is its support for <strong>transparency</strong>. PNG files can 
            include an alpha channel that allows parts of the image to be fully or partially transparent, 
            making it the go-to format for logos, icons, and graphics that need to overlay other content.
          </p>

          <h3>When to Use PNG</h3>
          <ul>
            <li><strong>Logos and icons</strong> that require transparent backgrounds</li>
            <li><strong>Graphics with text</strong> where crisp edges are important</li>
            <li><strong>Screenshots</strong> and UI elements</li>
            <li><strong>Images requiring editing</strong> without quality loss</li>
            <li><strong>Line art and diagrams</strong> with sharp edges</li>
          </ul>

          <h3>PNG Trade-offs</h3>
          <p>
            PNG files are typically larger than JPG files, especially for photographs with many colors 
            and gradients. While PNG excels at compressing images with large areas of uniform color, 
            it's less efficient for photographic content. For photos, you'll often see file sizes 3-5 
            times larger than equivalent JPG files.
          </p>

          {/* WebP Section */}
          <h2 id="what-is-webp">What is WebP? Why Google Created It</h2>
          <p>
            WebP is a modern image format developed by <strong>Google in 2010</strong> with one clear 
            mission: to make the web faster by creating smaller, better-quality images. After years of 
            gradual adoption, WebP is now supported by all major web browsers and has become the 
            preferred format for web performance optimization.
          </p>
          <p>
            What makes WebP special is its ability to combine the best features of both JPG and PNG. 
            It supports <strong>both lossy and lossless compression</strong>, as well as <strong>transparency 
            and animation</strong>. On average, WebP images are 25-35% smaller than equivalent JPG or 
            PNG files while maintaining the same visual quality.
          </p>

          <h3>When to Use WebP</h3>
          <ul>
            <li><strong>Website optimization</strong> for faster page loading</li>
            <li><strong>Any scenario where JPG or PNG would work</strong>—WebP usually does it better</li>
            <li><strong>E-commerce product images</strong> where speed impacts conversions</li>
            <li><strong>Blog and content images</strong> to improve Core Web Vitals</li>
            <li><strong>Mobile applications</strong> where bandwidth is limited</li>
          </ul>

          <h3>WebP Considerations</h3>
          <p>
            While browser support is now universal among modern browsers, some older software and 
            image editing applications may not fully support WebP. If you need maximum compatibility 
            with legacy systems, JPG or PNG might still be safer choices. However, for web use, 
            WebP is now the recommended format.
          </p>

          {/* PDF Section */}
          <h2 id="what-is-pdf">Understanding the PDF Format</h2>
          <p>
            PDF (Portable Document Format) was created by <strong>Adobe in 1993</strong> to present documents, 
            including text formatting and images, in a manner independent of application software, 
            hardware, and operating systems. Each PDF file encapsulates a complete description of a 
            fixed-layout flat document, including the text, fonts, vector graphics, raster images, 
            and other information needed to display it.
          </p>
          
          <h3>When to Use PDF</h3>
          <ul>
            <li><strong>Document Sharing:</strong> For sending documents that should look the same for everyone, regardless of their device or software.</li>
            <li><strong>Print Media:</strong> High-quality, print-ready documents for flyers, brochures, and forms.</li>
            <li><strong>Official Documents:</strong> Contracts, invoices, and reports where the layout and content must be preserved.</li>
            <li><strong>Portfolios & Resumes:</strong> Combining text and graphics in a professional, consistent format.</li>
          </ul>

          <h3>PDF Strengths & Limitations</h3>
          <p>
            PDF's main strength is its <strong>universal compatibility and fixed layout</strong>, ensuring that your document is viewed exactly as you intended. It can also be password-protected and secured. However, PDFs are not easily editable without specialized software. While they can contain images, they are not an image format themselves, which is why tools to extract images from PDFs are so useful.
          </p>
          
          {/* Comparison Section */}
          <h2 id="comparison">JPG vs PNG vs WebP: Complete Comparison</h2>
          <p>
            Choosing the right image format depends on your specific needs. Here's a comprehensive 
            comparison to help you make the best decision for your project:
          </p>

          <div className="overflow-x-auto my-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-secondary">
                  <th className="text-left p-4 font-semibold text-foreground border-b border-border">Feature</th>
                  <th className="text-left p-4 font-semibold text-foreground border-b border-border">JPG</th>
                  <th className="text-left p-4 font-semibold text-foreground border-b border-border">PNG</th>
                  <th className="text-left p-4 font-semibold text-foreground border-b border-border">WebP</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border-b border-border font-medium">Compression Type</td>
                  <td className="p-4 border-b border-border">Lossy</td>
                  <td className="p-4 border-b border-border">Lossless</td>
                  <td className="p-4 border-b border-border">Both</td>
                </tr>
                <tr className="bg-secondary/50">
                  <td className="p-4 border-b border-border font-medium">Transparency</td>
                  <td className="p-4 border-b border-border">❌ No</td>
                  <td className="p-4 border-b border-border">✅ Yes</td>
                  <td className="p-4 border-b border-border">✅ Yes</td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-border font-medium">Animation</td>
                  <td className="p-4 border-b border-border">❌ No</td>
                  <td className="p-4 border-b border-border">❌ No (APNG only)</td>
                  <td className="p-4 border-b border-border">✅ Yes</td>
                </tr>
                <tr className="bg-secondary/50">
                  <td className="p-4 border-b border-border font-medium">File Size (Photos)</td>
                  <td className="p-4 border-b border-border">Small</td>
                  <td className="p-4 border-b border-border">Large</td>
                  <td className="p-4 border-b border-border">Smallest</td>
                </tr>
                <tr>
                  <td className="p-4 border-b border-border font-medium">Best For</td>
                  <td className="p-4 border-b border-border">Photos</td>
                  <td className="p-4 border-b border-border">Graphics, Logos</td>
                  <td className="p-4 border-b border-border">Everything Web</td>
                </tr>
                <tr className="bg-secondary/50">
                  <td className="p-4 border-b border-border font-medium">Browser Support</td>
                  <td className="p-4 border-b border-border">Universal</td>
                  <td className="p-4 border-b border-border">Universal</td>
                  <td className="p-4 border-b border-border">All Modern</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Quick Decision Guide</h3>
          <p>
            Still unsure which format to choose? Here's a simple decision framework:
          </p>
          <ul>
            <li>Need transparency? → <strong>PNG or WebP</strong></li>
            <li>Optimizing for web speed? → <strong>WebP</strong></li>
            <li>Maximum compatibility needed? → <strong>JPG for photos, PNG for graphics</strong></li>
            <li>Editing and will save multiple times? → <strong>PNG</strong> (to avoid quality loss)</li>
            <li>Sharing on social media? → <strong>JPG</strong> (most widely accepted)</li>
          </ul>
        </article>
      </div>
    </section>
  );
};

export default EducationalContent;
