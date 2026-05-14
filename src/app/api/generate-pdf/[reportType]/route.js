// // app/api/generate-pdf/route.js
// import { NextResponse } from "next/server";
// import fs from "fs";
// import path from "path";

// export async function GET() {
//   try {
//     // Read HTML from /public folder
//     const htmlPath = path.join(process.cwd(), "public", "ambli-ai-seo-geo-audit-report.html");
//     let html = fs.readFileSync(htmlPath, "utf-8");

//     // Inject print-exact CSS so all colors/backgrounds are preserved
//     html = html.replace("</head>", `
//       <style>
//         * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
//         @page { margin: 0; size: A4 portrait; }
//         body { margin: 0 !important; }
//       </style>
//     </head>`);

//     // Use Puppeteer to render HTML → PDF (full color, full layout)
//     let browser;

//     if (process.env.NODE_ENV === "production") {
//       // Vercel production
//       const chromium = (await import("@sparticuz/chromium")).default;
//       const puppeteer = (await import("puppeteer-core")).default;
//       browser = await puppeteer.launch({
//         args: chromium.args,
//         defaultViewport: chromium.defaultViewport,
//         executablePath: await chromium.executablePath(),
//         headless: chromium.headless,
//       });
//     } else {
//       // Local development
//       const puppeteer = (await import("puppeteer")).default;
//       browser = await puppeteer.launch({ headless: "new" });
//     }

//     const page = await browser.newPage();
//     await page.setViewport({ width: 1100, height: 800 });
//     await page.setContent(html, { waitUntil: "networkidle0" });

//     const pdfBuffer = await page.pdf({
//       format: "A4",
//       printBackground: true,   // preserves ALL colors and backgrounds
//       margin: { top: 0, right: 0, bottom: 0, left: 0 },
//     });

//     await browser.close();

//     // Return PDF — browser sees Content-Disposition: attachment → direct download
//     return new NextResponse(pdfBuffer, {
//       status: 200,
//       headers: {
//         "Content-Type": "application/pdf",
//         "Content-Disposition": 'attachment; filename="ambli-ai-seo-geo-audit-report.pdf"',
//       },
//     });

//   } catch (error) {
//     console.error(error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }

// app/api/generate-pdf/[reportType]/route.js
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET(request, context) {
  const params = await context.params; 
  const { reportType } = params;

  // Map the URL param to your actual filenames in /public
  const reportMap = {
    "ambli-ai": "ambli-ai-seo-geo-audit-report",
    "vovance-seo": "vovance-seo-geo-audit",
    "vovance-llm": "vovance-llm-visibility-report",
  };

  const fileName = reportMap[reportType];

  if (!fileName) {
    return NextResponse.json({ error: "Invalid report type" }, { status: 400 });
  }

  try {
    const htmlPath = path.join(process.cwd(), "public", `${fileName}.html`);
    
    if (!fs.existsSync(htmlPath)) {
      return NextResponse.json({ error: "HTML file not found" }, { status: 404 });
    }

    let html = fs.readFileSync(htmlPath, "utf-8");

    // Inject CSS
    html = html.replace("</head>", `
      <style>
        * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        @page { margin: 0; size: A4 portrait; }
        body { margin: 0 !important; }
      </style>
    </head>`);

    let browser;
    if (process.env.NODE_ENV === "production") {
      const chromium = (await import("@sparticuz/chromium")).default;
      const puppeteer = (await import("puppeteer-core")).default;
      browser = await puppeteer.launch({
        args: chromium.args,
        defaultViewport: chromium.defaultViewport,
        executablePath: await chromium.executablePath(),
        headless: chromium.headless,
      });
    } else {
      const puppeteer = (await import("puppeteer")).default;
      browser = await puppeteer.launch({ headless: "new" });
    }

    const page = await browser.newPage();
    await page.setViewport({ width: 1100, height: 800 });
    await page.setContent(html, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
    });

    await browser.close();

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${fileName}.pdf"`,
      },
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}