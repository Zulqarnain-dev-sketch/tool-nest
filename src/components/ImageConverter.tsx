import { useState, useCallback, useRef } from "react";
import { Upload, Download, RefreshCw, X, Image as ImageIcon, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

type OutputFormat = "jpeg" | "png" | "webp";

interface ConvertedImage {
  name: string;
  originalSize: number;
  convertedSize: number;
  url: string;
  format: OutputFormat;
}

const formatLabels: Record<OutputFormat, string> = {
  jpeg: "JPG",
  png: "PNG",
  webp: "WebP",
};

const ImageConverter = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>("webp");
  const [isConverting, setIsConverting] = useState(false);
  const [convertedImage, setConvertedImage] = useState<ConvertedImage | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, or WebP)");
      return;
    }

    setError(null);
    setConvertedImage(null);
    setSelectedFile(file);

    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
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

  const convertImage = useCallback(async () => {
    if (!selectedFile || !preview) return;

    setIsConverting(true);
    setError(null);

    try {
      const img = new Image();
      img.src = preview;
      await new Promise((resolve) => (img.onload = resolve));

      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context not available");

      // For PNG with transparency, use transparent background
      if (outputFormat !== "png") {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.drawImage(img, 0, 0);

      const mimeType = `image/${outputFormat}`;
      const quality = outputFormat === "png" ? 1 : 0.92;
      
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Conversion failed"))),
          mimeType,
          quality
        );
      });

      const url = URL.createObjectURL(blob);
      const baseName = selectedFile.name.replace(/\.[^/.]+$/, "");

      setConvertedImage({
        name: `${baseName}.${outputFormat === "jpeg" ? "jpg" : outputFormat}`,
        originalSize: selectedFile.size,
        convertedSize: blob.size,
        url,
        format: outputFormat,
      });
    } catch (err) {
      setError("Conversion failed. Please try again with a different image.");
    } finally {
      setIsConverting(false);
    }
  }, [selectedFile, preview, outputFormat]);

  const downloadImage = useCallback(() => {
    if (!convertedImage) return;
    const link = document.createElement("a");
    link.href = convertedImage.url;
    link.download = convertedImage.name;
    link.click();
  }, [convertedImage]);

  const reset = useCallback(() => {
    setSelectedFile(null);
    setPreview(null);
    setConvertedImage(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <section id="image-converter" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Image Format Converter
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Upload your image and convert it to JPG, PNG, or WebP format instantly.
            All processing happens in your browser—your files never leave your device.
          </p>
        </div>

        <div className="bg-card rounded-2xl shadow-elevated p-6 md:p-8">
          {/* Upload Area */}
          {!selectedFile && (
            <div
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 cursor-pointer ${
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50 hover:bg-secondary/50"
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              />
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-medium text-foreground mb-1">
                    Drop your image here or click to browse
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Supports JPG, PNG, and WebP formats
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Preview & Convert Area */}
          {selectedFile && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Original Image */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-foreground">Original</span>
                    <button
                      onClick={reset}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="relative aspect-video bg-secondary rounded-xl overflow-hidden flex items-center justify-center">
                    {preview && (
                      <img
                        src={preview}
                        alt="Preview"
                        className="max-w-full max-h-full object-contain"
                      />
                    )}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <ImageIcon className="w-4 h-4" />
                    <span className="truncate">{selectedFile.name}</span>
                    <span className="text-primary font-medium">
                      ({formatBytes(selectedFile.size)})
                    </span>
                  </div>
                </div>

                {/* Converted Image */}
                <div className="flex-1">
                  <div className="mb-3">
                    <span className="text-sm font-medium text-foreground">Converted</span>
                  </div>
                  <div className="relative aspect-video bg-secondary rounded-xl overflow-hidden flex items-center justify-center">
                    {convertedImage ? (
                      <img
                        src={convertedImage.url}
                        alt="Converted"
                        className="max-w-full max-h-full object-contain"
                      />
                    ) : (
                      <div className="text-muted-foreground text-sm">
                        Select format and convert
                      </div>
                    )}
                  </div>
                  {convertedImage && (
                    <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="truncate">{convertedImage.name}</span>
                      <span className="text-success font-medium">
                        ({formatBytes(convertedImage.convertedSize)})
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Format Selection */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-foreground">Convert to:</span>
                  <div className="flex gap-2">
                    {(["jpeg", "png", "webp"] as OutputFormat[]).map((format) => (
                      <button
                        key={format}
                        onClick={() => setOutputFormat(format)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          outputFormat === format
                            ? "bg-primary text-primary-foreground shadow-soft"
                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                        }`}
                      >
                        {formatLabels[format]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  {!convertedImage ? (
                    <Button
                      variant="hero"
                      onClick={convertImage}
                      disabled={isConverting}
                    >
                      {isConverting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          Converting...
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-4 h-4" />
                          Convert Image
                        </>
                      )}
                    </Button>
                  ) : (
                    <>
                      <Button variant="outline" onClick={() => setConvertedImage(null)}>
                        Convert Again
                      </Button>
                      <Button variant="hero" onClick={downloadImage}>
                        <Download className="w-4 h-4" />
                        Download {formatLabels[convertedImage.format]}
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mt-4 flex items-center gap-2 text-destructive text-sm">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          {/* Privacy Note */}
          <div className="mt-6 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              🔒 <strong>Your privacy is protected.</strong> All image processing happens locally in your browser.
              Your files are never uploaded to any server and are automatically cleared when you close this page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageConverter;
