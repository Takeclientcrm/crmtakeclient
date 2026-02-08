"use client";

import { useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Download, CheckCircle, BarChart3, Globe, Users } from "lucide-react";

export default function Home() {
  const printRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadPdf = async () => {
    if (!printRef.current) return;

    setIsGenerating(true);

    try {
      const element = printRef.current;
      const canvas = await html2canvas(element, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff", // Ensure white background
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      // If content is smaller than page, center it vertically or just place at top
      // If content is larger, we scale it to fit ONE page as requested
      if (imgHeight > pageHeight) {
        const scaleFactor = pageHeight / imgHeight;
        const scaledWidth = imgWidth * scaleFactor;
        const scaledHeight = imgHeight * scaleFactor;
        // Center horizontally
        const x = (210 - scaledWidth) / 2;
        pdf.addImage(imgData, "PNG", x, 0, scaledWidth, scaledHeight);
      } else {
        pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      }

      pdf.save("click-sales-media-presentation.pdf");
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center gap-8 font-sans">
      {/* Controls */}
      <div className="w-full max-w-[210mm] flex justify-end">
        <button
          onClick={handleDownloadPdf}
          disabled={isGenerating}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            "Generating..."
          ) : (
            <>
              <Download className="w-5 h-5" />
              Download PDF
            </>
          )}
        </button>
      </div>

      {/* Presentation Content - A4 Aspect Ratio */}
      <div className="shadow-2xl">
        <div
          ref={printRef}
          className="w-[210mm] min-h-[297mm] bg-white text-slate-800 relative overflow-hidden flex flex-col"
          style={{ margin: "0 auto" }} // Center in view
        >
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-bl-full -z-0" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-50 rounded-tr-full -z-0" />

          {/* Header */}
          <header className="p-12 z-10">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-5xl font-bold text-slate-900 tracking-tight mb-2">
                  Click Sales <span className="text-blue-600">Media</span>
                </h1>
                <p className="text-xl text-slate-500 font-medium">
                  Digital Performance Marketing
                </p>
              </div>
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white">
                <BarChart3 className="w-8 h-8" />
              </div>
            </div>
            <div className="mt-8 h-1 w-24 bg-blue-600 rounded-full" />
          </header>

          {/* Main Content */}
          <main className="flex-1 px-12 py-8 z-10 flex flex-col gap-10">
            {/* Hero Section */}
            <section>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">
                Driving Growth Through Data
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                We specialize in high-performance digital marketing strategies
                that deliver measurable results. Our approach combines creative
                excellence with data-driven insights to scale your business.
              </p>
            </section>

            {/* Key Metrics / Services */}
            <section className="grid grid-cols-2 gap-8">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3 mb-3">
                  <Globe className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-slate-800">
                    Global Reach
                  </h3>
                </div>
                <p className="text-slate-600">
                  Targeting audiences across 50+ countries with localized
                  strategies.
                </p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                <div className="flex items-center gap-3 mb-3">
                  <Users className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-slate-800">
                    Audience Targeting
                  </h3>
                </div>
                <p className="text-slate-600">
                  Precision targeting using advanced AI and behavioral analytics.
                </p>
              </div>
            </section>

            {/* Bullet Points */}
            <section>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">
                Why Choose Us?
              </h3>
              <ul className="space-y-4">
                {[
                  "ROI-focused campaigns with real-time optimization",
                  "Cross-channel integration (Social, Search, Display)",
                  "Custom creative assets tailored to your brand",
                  "Transparent reporting and dedicated account management",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-lg text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </main>

          {/* Footer */}
          <footer className="p-12 bg-slate-900 text-white mt-auto z-10">
            <div className="flex justify-between items-end">
              <div>
                <h4 className="text-xl font-bold mb-2">Contact Us</h4>
                <p className="text-slate-400">contact@clicksalesmedia.com</p>
                <p className="text-slate-400">+1 (555) 123-4567</p>
                <p className="text-slate-400">www.clicksalesmedia.com</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">
                  © 2024 Click Sales Media. All rights reserved.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
