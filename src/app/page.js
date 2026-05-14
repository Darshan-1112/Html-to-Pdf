// // "use client";
// // import React from 'react';

// // export default function HomePage() {

// //   const generatePDF = async () => {
// //     // 1. Dynamic import to avoid SSR issues
// //     const html2pdf = (await import('html2pdf.js')).default;

// //     try {
// //       // 2. Fetch the external HTML file
// //       // Ensure your html file is in the /public folder (e.g., public/template.html)
// //       const response = await fetch('/ambli-ai-seo-geo-audit-report.html');
// //       const htmlContent = await response.text();

// //       // 3. Create a temporary hidden element to hold the HTML content
// //       const element = document.createElement('div');
// //       element.innerHTML = htmlContent;
      
// //       // 4. PDF Configuration
// //       const options = {
// //         margin: 1,
// //         filename: 'downloaded-file.pdf',
// //         image: { type: 'jpeg', quality: 0.98 },
// //         html2canvas: { scale: 2 },
// //         jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
// //       };

// //       // 5. Generate and Save
// //       html2pdf().set(options).from(element).save();

// //     } catch (error) {
// //       console.error("Error generating PDF:", error);
// //     }
// //   };

// //   return (
// //     <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
// //       <button 
// //         onClick={generatePDF}
// //         style={{ padding: '10px 20px', cursor: 'pointer' }}
// //       >
// //         Generate and Download PDF
// //       </button>
// //     </div>
// //   );
// // }

// "use client";
// import React, { useState } from "react";

// export default function HomePage() {
//   const [loading, setLoading] = useState(false);

//   const generatePDF = async () => {
//     setLoading(true);
//     try {
//       // 1. Fetch the HTML file from /public folder
//       const response = await fetch("/ambli-ai-seo-geo-audit-report.html");
//       const htmlContent = await response.text();

//       // 2. Open a new browser window — this is the key trick.
//       //    A new window loads the HTML as a REAL document, so every
//       //    <style>, CSS variable, Google Font, and color renders correctly.
//       const printWindow = window.open("", "_blank", "width=1100,height=800");

//       // 3. Write the full HTML into the new window
//       printWindow.document.open();
//       printWindow.document.write(`
//         ${htmlContent}
//         <style>
//           /* Force ALL backgrounds and colors to print exactly as on screen */
//           * {
//             -webkit-print-color-adjust: exact !important;
//             print-color-adjust: exact !important;
//             color-adjust: exact !important;
//           }

//           /* Hide browser's default header/footer (URL, date, page number) */
//           @page {
//             margin: 0;
//             size: A4 portrait;
//           }

//           /* Remove any body margin so content fills the page edge-to-edge */
//           body {
//             margin: 0 !important;
//             padding: 0 !important;
//           }

//           /* Auto page-break — avoid splitting cards/rows mid-element */
//           .section,
//           .ci-card,
//           .findings-table tr,
//           .sum-table tr,
//           .card-box {
//             page-break-inside: avoid;
//             break-inside: avoid;
//           }
//         </style>
//       `);
//       printWindow.document.close();

//       // 4. Wait for all fonts and images inside the new window to fully load,
//       //    THEN trigger the browser's Save as PDF dialog
//       printWindow.onload = () => {
//         // Small extra delay so Google Fonts finish rendering
//         setTimeout(() => {
//           printWindow.focus();
//           printWindow.print();

//           // Close the helper window after the user finishes the print dialog
//           printWindow.onafterprint = () => printWindow.close();
//           setLoading(false);
//         }, 800);
//       };

//       // Fallback: if onload already fired before we assigned it
//       setTimeout(() => {
//         if (!printWindow.closed) {
//           printWindow.focus();
//           printWindow.print();
//           printWindow.onafterprint = () => printWindow.close();
//           setLoading(false);
//         }
//       }, 4000);
//     } catch (error) {
//       console.error("Error generating PDF:", error);
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         alignItems: "center",
//         justifyContent: "center",
//         minHeight: "100vh",
//         gap: "12px",
//         fontFamily: "Arial, sans-serif",
//       }}
//     >
//       <button
//         onClick={generatePDF}
//         disabled={loading}
//         style={{
//           padding: "14px 32px",
//           fontSize: "16px",
//           fontWeight: "600",
//           cursor: loading ? "not-allowed" : "pointer",
//           background: loading ? "#9CA3AF" : "#0B4F6C",
//           color: "#fff",
//           border: "none",
//           borderRadius: "8px",
//           transition: "background 0.2s",
//         }}
//       >
//         {loading ? "Opening PDF preview…" : "Download Report as PDF"}
//       </button>

//       <p style={{ fontSize: "13px", color: "#6B7280", maxWidth: "380px", textAlign: "center" }}>
//         A print preview will open. Choose <strong>"Save as PDF"</strong> as the
//         destination in your browser's print dialog.
//       </p>
//     </div>
//   );
// }

// "use client";
// import React, { useState } from "react";

// export default function HomePage() {
//   const [loading, setLoading] = useState(false);

//   const downloadPDF = async () => {
//     setLoading(true);
//     try {
//       // Direct API call → returns PDF binary → auto downloads
//       const response = await fetch("/api/generate-pdf");

//       if (!response.ok) throw new Error("Failed");

//       const blob = await response.blob();
//       const url = URL.createObjectURL(blob);

//       // Invisible <a> tag click = direct download, zero dialogs, zero popups
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = "ambli-ai-seo-geo-audit-report.pdf";
//       a.style.display = "none";
//       document.body.appendChild(a);
//       a.click();
//       a.remove();
//       URL.revokeObjectURL(url);

//     } catch (err) {
//       console.error(err);
//       alert("Error generating PDF");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{
//       display: "flex", flexDirection: "column",
//       alignItems: "center", justifyContent: "center",
//       minHeight: "100vh", fontFamily: "Arial, sans-serif",
//     }}>
//       <button
//         onClick={downloadPDF}
//         disabled={loading}
//         style={{
//           padding: "14px 32px", fontSize: "16px", fontWeight: "600",
//           cursor: loading ? "not-allowed" : "pointer",
//           background: loading ? "#9CA3AF" : "#0B4F6C",
//           color: "#fff", border: "none", borderRadius: "8px",
//           display: "flex", alignItems: "center", gap: "8px",
//         }}
//       >
//         {loading ? (
//           <>
//             <span style={{
//               width: "16px", height: "16px", border: "2px solid #fff",
//               borderTopColor: "transparent", borderRadius: "50%",
//               display: "inline-block", animation: "spin 0.8s linear infinite",
//             }} />
//             Generating PDF…
//           </>
//         ) : "⬇ Ambli-Ai Download Report as PDF"}
//       </button>
//       <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
//     </div>
//   );
// }


"use client";
import React, { useState } from "react";

export default function HomePage() {
  const [loadingType, setLoadingType] = useState(null); // Track which button is loading

  const downloadPDF = async (type, displayName) => {
    setLoadingType(type);
    try {
      const response = await fetch(`/api/generate-pdf/${type}`);

      if (!response.ok) throw new Error("Failed to generate PDF");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `${displayName}.pdf`;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Error generating PDF");
    } finally {
      setLoadingType(null);
    }
  };

  const buttonStyle = (type) => ({
    padding: "14px 32px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: loadingType ? "not-allowed" : "pointer",
    background: loadingType === type ? "#9CA3AF" : "#0B4F6C",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    width: "350px",
    justifyContent: "center",
  });

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      minHeight: "100vh", fontFamily: "Arial, sans-serif", gap: "20px"
    }}>
      <h1 style={{ marginBottom: "20px", color: "#333" }}>Download Reports</h1>

      {/* Button 1: Ambli AI */}
      <button
        onClick={() => downloadPDF("ambli-ai", "Ambli-AI-Audit-Report")}
        disabled={!!loadingType}
        style={buttonStyle("ambli-ai")}
      >
        {loadingType === "ambli-ai" ? <LoadingSpinner /> : "⬇ Ambli-Ai Audit Report"}
      </button>

      {/* Button 2: Vovance SEO */}
      <button
        onClick={() => downloadPDF("vovance-seo", "Vovance-SEO-Geo-Audit")}
        disabled={!!loadingType}
        style={buttonStyle("vovance-seo")}
      >
        {loadingType === "vovance-seo" ? <LoadingSpinner /> : "⬇ Vovance SEO Geo Audit"}
      </button>

      {/* Button 3: Vovance LLM */}
      <button
        onClick={() => downloadPDF("vovance-llm", "Vovance-LLM-Visibility-Report")}
        disabled={!!loadingType}
        style={buttonStyle("vovance-llm")}
      >
        {loadingType === "vovance-llm" ? <LoadingSpinner /> : "⬇ Vovance LLM Visibility Report"}
      </button>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// Simple Spinner Component
const LoadingSpinner = () => (
  <>
    <span style={{
      width: "16px", height: "16px", border: "2px solid #fff",
      borderTopColor: "transparent", borderRadius: "50%",
      display: "inline-block", animation: "spin 0.8s linear infinite",
    }} />
    Generating...
  </>
);