import { useState, useCallback, useRef } from "react";
import { Upload, RefreshCw, X, File as FileIcon, CheckCircle, AlertCircle, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// Since pdfjs-dist is loaded from a CDN, we need to declare the global object
declare const pdfjsLib: any;

interface ConvertedPage {
  pageNumber: number;
  url: string;
  name: string;
}

const PdfConverter = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [convertedPages, setConvertedPages] = useState<ConvertedPage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback((file: File) => {
    if (file.type !== "application/pdf") {
      setError("Please select a valid PDF file.");
      return;
    }

    setError(null);
    setConvertedPages([]);
    setSelectedFile(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const reset = useCallback(() => {
    setSelectedFile(null);
    setConvertedPages([]);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  const convertPdf = useCallback(async () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    setError(null);
    setConvertedPages([]);

    try {
      // Set worker source for pdfjs-dist
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@4.3.136/build/pdf.worker.min.mjs`;

      const reader = new FileReader();
      reader.readAsArrayBuffer(selectedFile);

      reader.onload = async (event) => {
        if (!event.target?.result) {
          setError("Failed to read the PDF file.");
          setIsProcessing(false);
          return;
        }

        const pdf = await pdfjsLib.getDocument(event.target.result).promise;
        const pages: ConvertedPage[] = [];
        const baseName = selectedFile.name.replace(/\.pdf$/i, "");

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 2.0 }); // Use a higher scale for better quality
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");
          
          if (!context) {
            continue; // Or handle error
          }

          canvas.height = viewport.height;
          canvas.width = viewport.width;

          await page.render({ canvasContext: context, viewport: viewport }).promise;
          
          const url = canvas.toDataURL("image/png");
          pages.push({
            pageNumber: i,
            url,
            name: `${baseName}-page-${i}.png`,
          });
        }

        setConvertedPages(pages);
        setIsProcessing(false);
      };

      reader.onerror = () => {
        setError("Failed to read the file.");
        setIsProcessing(false);
      };

    } catch (err) {
      setError("Failed to process the PDF. The file might be corrupted or in an unsupported format.");
      setIsProcessing(false);
    }
  }, [selectedFile]);

  return (
    <section id="pdf-converter" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            PDF to Image Converter
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Extract every page from your PDF as a high-quality image.
            All processing happens in your browser for complete privacy.
          </p>
        </div>

        <Card className="shadow-elevated">
          {/* Upload Area */}
          {!selectedFile && (
            <CardContent
              className={`p-8 md:p-10 ${convertedPages.length > 0 ? 'hidden' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <div
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 cursor-pointer ${
                  isDragging
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 hover:bg-secondary/50"
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                />
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Upload className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-foreground mb-1">
                      Drop your PDF here or click to browse
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Extract pages as high-quality images
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          )}

          {/* Processing and Results Area */}
          {selectedFile && (
            <CardContent className="p-8 md:p-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <FileIcon className="w-5 h-5 text-primary" />
                  <span className="font-medium truncate">{selectedFile.name}</span>
                </div>
                <button
                  onClick={reset}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {convertedPages.length === 0 && (
                <div className="text-center">
                  <Button
                    variant="hero"
                    size="lg"
                    onClick={convertPdf}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin mr-2" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <RefreshCw className="w-5 h-5 mr-2" />
                        Convert to Images
                      </>
                    )}
                  </Button>
                </div>
              )}

              {convertedPages.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-center">Extracted Pages</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {convertedPages.map((page) => (
                      <div key={page.pageNumber} className="relative group border rounded-lg overflow-hidden">
                        <img src={page.url} alt={`Page ${page.pageNumber}`} className="w-full h-auto" />
                        <a
                          href={page.url}
                          download={page.name}
                          className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Download className="w-8 h-8 text-white" />
                        </a>
                      </div>
                    ))}
                  </div>
                   <div className="flex justify-center mt-6">
                      <Button variant="outline" onClick={reset}>
                        Convert Another PDF
                      </Button>
                    </div>
                </div>
              )}

            </CardContent>
          )}
          {error && (
            <CardContent className="p-8 md:p-10 pt-0">
                <div className="flex items-center gap-2 text-destructive text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                </div>
            </CardContent>
            )}
        </Card>
      </div>
    </section>
  );
};

export default PdfConverter;
