import{c as h,r as b,j as e,X as u,b as y,A as v,D as w,a as k}from"./index-CyHS5QeY.js";import{C as $}from"./check-DrwEb-GV.js";/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],N=h("file-text",j);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],S=h("printer",C);function g(s,a,n){const o=n.find(t=>t.isCurrent),r=new Date().toLocaleString(),p=a.yogas.map(t=>`
      <div style="margin-bottom: 14px; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; background-color: #f8fafc; page-break-inside: avoid;">
        <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px;">
          <div>
            <span style="font-size: 10px; font-weight: bold; text-transform: uppercase; background-color: #fef3c7; color: #92400e; padding: 2px 6px; border-radius: 4px;">
              ${t.category}
            </span>
            <h4 style="margin: 4px 0 0 0; font-size: 16px; color: #0f172a; font-family: serif;">
              ${t.name}
            </h4>
          </div>
          <span style="font-weight: bold; color: #b45309; font-size: 14px;">
            ${t.strength}% Strength
          </span>
        </div>
        <p style="margin: 4px 0 8px 0; font-size: 12px; line-height: 1.5; color: #334155;">
          ${t.description}
        </p>
        <div style="font-size: 11px; color: #64748b; border-top: 1px dashed #cbd5e1; padding-top: 6px;">
          <strong>Formed by:</strong> ${t.planets.join(" + ")} &nbsp;•&nbsp; 
          <strong>Activation:</strong> ${t.activation}
          ${t.celebrity?`&nbsp;•&nbsp; <strong>Celebrity Alignment:</strong> ${t.celebrity}`:""}
        </div>
      </div>
    `).join(""),l=["Lagna","Sun","Moon","Mars","Mercury","Jupiter","Venus","Saturn","Rahu","Ketu"].map(t=>{const i=a.planetData[t];if(!i)return"";let d="Standard";return i.isExalted?d="Exalted (Uchha)":i.isDebilitated?d="Debilitated (Neecha)":i.isOwnSign&&(d="Own Sign (Swakshetra)"),i.isCombust&&(d+=" [Combust]"),`
        <tr style="border-bottom: 1px solid #e2e8f0; font-size: 12px;">
          <td style="padding: 8px 10px; font-weight: bold; color: #0f172a;">${t}</td>
          <td style="padding: 8px 10px; color: #334155;">${i.signName} (${i.sanskritSign})</td>
          <td style="padding: 8px 10px; font-family: monospace; color: #b45309;">${i.degInSign.toFixed(2)}°</td>
          <td style="padding: 8px 10px; font-weight: 600; color: #0f172a;">House ${i.house}</td>
          <td style="padding: 8px 10px; color: #475569;">${d}</td>
        </tr>
      `}).join(""),x=n.map(t=>`
      <tr style="border-bottom: 1px solid #e2e8f0; font-size: 11px; ${t.isCurrent?"background-color: #fef3c7; font-weight: bold;":""}">
        <td style="padding: 6px 10px; color: #0f172a;">
          ${t.lord} Mahadasha ${t.isCurrent?'<span style="color: #15803d;">[ACTIVE NOW]</span>':""}
        </td>
        <td style="padding: 6px 10px; color: #475569;">${t.start} — ${t.end}</td>
        <td style="padding: 6px 10px; color: #64748b;">${t.spanYears} Years</td>
        <td style="padding: 6px 10px; color: #334155;">${t.significance}</td>
      </tr>
    `).join("");return`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Kundli Yog Dossier - ${s.userName}</title>
  <style>
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; margin: 0; padding: 20px; }
      .no-print { display: none !important; }
      @page { margin: 1.5cm; }
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #0f172a;
      background-color: #ffffff;
      line-height: 1.5;
      padding: 30px;
      max-width: 850px;
      margin: 0 auto;
    }
    h1, h2, h3, h4 { font-family: "Georgia", serif; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; }
    th { text-align: left; padding: 8px 10px; background-color: #f1f5f9; color: #475569; font-size: 11px; text-transform: uppercase; border-bottom: 2px solid #cbd5e1; }
  </style>
</head>
<body>
  <!-- Print action button for screen view -->
  <div class="no-print" style="margin-bottom: 20px; padding: 12px 18px; background: #0f172a; color: white; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
    <div>
      <strong>KundliYog Official Dossier</strong> • Click "Print / Save PDF" to download your permanent document
    </div>
    <button onclick="window.print()" style="background: #f59e0b; color: #0f172a; font-weight: bold; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; text-transform: uppercase; font-size: 12px;">
      🖨️ Print / Save PDF
    </button>
  </div>

  <!-- Report Header -->
  <div style="border-bottom: 3px solid #b45309; padding-bottom: 16px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end;">
    <div>
      <img src="/logo-header-light.png" alt="Kundli Yog" style="height: 42px; width: auto; margin-bottom: 12px; display: block;" />
      <div style="font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; color: #b45309;">
        Classical Vedic Astrology Intelligence
      </div>
      <h1 style="margin: 4px 0 2px 0; font-size: 26px; color: #0f172a;">
        Comprehensive Kundli Yog Dossier
      </h1>
      <div style="font-size: 13px; color: #475569;">
        Generated for: <strong>${s.userName}</strong> &nbsp;•&nbsp; Date of Calculation: ${r}
      </div>
    </div>
    <div style="text-align: right;">
      <div style="font-size: 11px; color: #64748b;">Ayanamsa Standard:</div>
      <div style="font-weight: bold; color: #0f172a; font-size: 12px;">Chitrapaksha (Lahiri) Sidereal</div>
      <div style="font-size: 20px; font-weight: 900; color: #b45309; margin-top: 4px;">
        ${a.chartScore}% Power
      </div>
    </div>
  </div>

  <!-- Birth Particulars Grid -->
  <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 14px 18px; margin-bottom: 24px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; font-size: 12px;">
    <div>
      <span style="color: #64748b; display: block; font-size: 10px; text-transform: uppercase;">Birth Date & Time</span>
      <strong>${s.dob} at ${s.tob}</strong>
    </div>
    <div>
      <span style="color: #64748b; display: block; font-size: 10px; text-transform: uppercase;">Lagna (Ascendant)</span>
      <strong>${a.lagnaSignName} (${a.lagnaSanskrit})</strong>
    </div>
    <div>
      <span style="color: #64748b; display: block; font-size: 10px; text-transform: uppercase;">Moon Sign & Nakshatra</span>
      <strong>${a.moonSignName} • ${a.nakshatraName} (Pada ${a.nakshatraPada})</strong>
    </div>
    <div>
      <span style="color: #64748b; display: block; font-size: 10px; text-transform: uppercase;">Coordinates & Timezone</span>
      <strong>${s.lat.toFixed(2)}°N, ${s.lon.toFixed(2)}°E (UTC ${s.tz>=0?"+":""}${s.tz})</strong>
    </div>
    <div>
      <span style="color: #64748b; display: block; font-size: 10px; text-transform: uppercase;">Total Detected Yogas</span>
      <strong style="color: #b45309;">${a.yogas.length} Classical Combinations</strong>
    </div>
    <div>
      <span style="color: #64748b; display: block; font-size: 10px; text-transform: uppercase;">Current Mahadasha</span>
      <strong style="color: #15803d;">${o?o.lord:"Active"} Phase</strong>
    </div>
  </div>

  <!-- Section: Detected Classical Yogas -->
  <h2 style="font-size: 18px; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; margin-top: 24px;">
    1. Detected Classical Vedic Yogas (${a.yogas.length})
  </h2>
  <div style="margin-top: 12px;">
    ${p}
  </div>

  <!-- Section: Sidereal Planetary Longitudes -->
  <h2 style="font-size: 18px; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; margin-top: 28px; page-break-before: auto;">
    2. Sidereal Planetary Longitudes (Nirayana Ephemeris)
  </h2>
  <table>
    <thead>
      <tr>
        <th>Graha</th>
        <th>Rasi (Sign)</th>
        <th>Degree In Sign</th>
        <th>House (Bhava)</th>
        <th>Dignity Status</th>
      </tr>
    </thead>
    <tbody>
      ${l}
    </tbody>
  </table>

  <!-- Section: 120-Year Vimshottari Dasha Schedule -->
  <h2 style="font-size: 18px; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; margin-top: 28px; page-break-before: auto;">
    3. Vimshottari Dasha Timeline (120-Year Cycle)
  </h2>
  <p style="font-size: 12px; color: #475569; margin: 6px 0 10px 0;">
    Planetary yogas manifest their tangible karmic fruits during the Mahadasha and Antardasha of the participating lord planets.
  </p>
  <table>
    <thead>
      <tr>
        <th>Mahadasha</th>
        <th>Active Years</th>
        <th>Span</th>
        <th>Life Domain Focus</th>
      </tr>
    </thead>
    <tbody>
      ${x}
    </tbody>
  </table>

  <!-- Astrological Guidance & Disclaimer -->
  <div style="margin-top: 36px; padding: 14px; border-top: 2px solid #e2e8f0; font-size: 11px; color: #64748b; line-height: 1.6;">
    <strong>Classical Astrological Disclaimer:</strong> This document is generated based on classical mathematical rules from <em>Brihat Parashara Hora Shastra</em>, <em>Saravali</em>, and <em>Phaladeepika</em> using Chitrapaksha (Lahiri) Ayanamsa. Astrology serves as a reflective lens for self-understanding, spiritual orientation, and life rhythm planning. Results depend on individual free will (Purushartha), moral ethics, and active karma.
    <div style="margin-top: 8px; color: #94a3b8;">
      © ${new Date().getFullYear()} KundliYog. For educational, research, and astrological orientation purposes.
    </div>
  </div>
</body>
</html>
  `}function D(s,a,n){const o=g(s,a,n),r=new Blob([o],{type:"text/html;charset=utf-8"}),p=URL.createObjectURL(r),l=document.createElement("a");l.href=p,l.download=`${s.userName.replace(/\s+/g,"_")}_KundliYog_Dossier.html`,document.body.appendChild(l),l.click(),document.body.removeChild(l),URL.revokeObjectURL(p)}function z(s,a,n){const o=g(s,a,n),r=window.open("","_blank");r&&(r.document.open(),r.document.write(o),r.document.close())}const A=({isOpen:s,onClose:a,input:n,analysis:o,dashaSchedule:r})=>{const[p,l]=b.useState(!1);if(!s)return null;const x=()=>{z(n,o,r)},t=()=>{D(n,o,r)},i=()=>{var m;const d=`🕉️ KUNDLI YOG DOSSIER for ${n.userName}
Lagna: ${o.lagnaSignName} (${o.lagnaSanskrit}) | Moon: ${o.moonSignName} | Nakshatra: ${o.nakshatraName} (Pada ${o.nakshatraPada})
Chart Power: ${o.chartScore}%

Detected Classical Yogas (${o.yogas.length}):
${o.yogas.map((c,f)=>`${f+1}. ${c.name} (${c.strength}% Strength) - ${c.category}
   Formed by: ${c.planets.join(" + ")}
   Activation: ${c.activation}`).join(`

`)}

Vimshottari Dasha Current: ${((m=r.find(c=>c.isCurrent))==null?void 0:m.lord)||"Active"} Mahadasha

Generated with Sidereal Lahiri Ephemeris via Kundli Yog Calculator (https://www.kundliyogcalculator.com)`;navigator.clipboard.writeText(d),l(!0),setTimeout(()=>l(!1),2500)};return e.jsx("div",{id:"download-report-modal",className:"fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto",children:e.jsxs("div",{className:"bg-white border border-[#E2DCB9] rounded-2xl max-w-lg w-full p-6 sm:p-8 text-left shadow-2xl relative my-8",children:[e.jsx("button",{id:"close-download-modal-btn",onClick:a,className:"absolute top-5 right-5 text-[#828892] hover:text-[#003865] p-1.5 rounded-lg bg-[#FAF8F2] hover:bg-[#EFE6C8] transition cursor-pointer",children:e.jsx(u,{className:"w-5 h-5"})}),e.jsx(y,{variant:"full",size:"sm",className:"mb-4"}),e.jsxs("div",{className:"flex items-center space-x-2 text-[#FBAF3C] mb-1",children:[e.jsx(v,{className:"w-4 h-4"}),e.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-[#003865]",children:"Export Official Dossier"})]}),e.jsx("h3",{className:"text-2xl font-bold text-[#003865] font-cinzel",children:"Download Final Kundli Yog"}),e.jsxs("p",{className:"text-xs text-[#828892] mt-1 mb-6 leading-relaxed font-normal",children:["Export your complete sidereal astrological analysis for ",e.jsx("strong",{className:"text-[#003865]",children:n.userName})," including all ",o.yogas.length," detected yogas, strength factors, planetary coordinates, and 120-year Vimshottari schedule."]}),e.jsxs("div",{className:"space-y-3.5",children:[e.jsxs("button",{id:"download-modal-pdf-btn",onClick:x,className:"w-full p-4 rounded-xl bg-[#FBAF3C] hover:bg-[#e59f30] text-[#003865] border border-[#e59f30] font-bold text-sm transition flex items-center justify-between shadow-xs cursor-pointer",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx(S,{className:"w-5 h-5 text-[#003865]"}),e.jsxs("div",{className:"text-left",children:[e.jsx("div",{className:"font-extrabold uppercase tracking-wide text-xs text-[#003865]",children:"Print or Save as PDF"}),e.jsx("div",{className:"text-[11px] font-medium text-[#003865]/90",children:"Formatted high-res document ready for printing or PDF archival"})]})]}),e.jsx("span",{className:"text-xs font-black uppercase text-[#003865]",children:"Instant ➔"})]}),e.jsxs("button",{id:"download-modal-html-btn",onClick:t,className:"w-full p-4 rounded-xl bg-[#FAF8F2] hover:bg-white border border-[#E2DCB9] hover:border-[#003865] text-[#003865] font-semibold text-sm transition flex items-center justify-between cursor-pointer shadow-xs",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx(w,{className:"w-5 h-5 text-[#003865]"}),e.jsxs("div",{className:"text-left",children:[e.jsx("div",{className:"text-xs font-bold text-[#003865]",children:"Download Offline Dossier (.HTML)"}),e.jsx("div",{className:"text-[11px] text-[#828892] font-normal",children:"Standalone document that opens in any browser without internet"})]})]}),e.jsx("span",{className:"text-xs text-[#003865] font-bold",children:".html file"})]}),e.jsxs("button",{id:"download-modal-copy-summary-btn",onClick:i,className:"w-full p-4 rounded-xl bg-[#FAF8F2] hover:bg-white border border-[#E2DCB9] hover:border-[#003865] text-[#003865] font-semibold text-sm transition flex items-center justify-between cursor-pointer shadow-xs",children:[e.jsxs("div",{className:"flex items-center space-x-3",children:[e.jsx(N,{className:"w-5 h-5 text-[#003865]"}),e.jsxs("div",{className:"text-left",children:[e.jsx("div",{className:"text-xs font-bold text-[#003865]",children:"Copy Complete Text Summary"}),e.jsx("div",{className:"text-[11px] text-[#828892] font-normal",children:"For pasting into notes, WhatsApp, email, or consultations"})]})]}),p?e.jsxs("span",{className:"text-xs text-[#003865] font-bold flex items-center space-x-1",children:[e.jsx($,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copied!"})]}):e.jsx("span",{className:"text-xs text-[#828892] font-medium",children:"Copy"})]})]}),e.jsxs("div",{className:"mt-6 pt-4 border-t border-[#E2DCB9] flex items-center space-x-2 text-[11px] text-[#828892]",children:[e.jsx(k,{className:"w-4 h-4 text-[#FBAF3C] flex-shrink-0"}),e.jsx("span",{children:"Calculations strictly follow classical Parashari Jyotish guidelines with zero ads or watermarks."})]})]})})};export{A as DownloadReportModal};
