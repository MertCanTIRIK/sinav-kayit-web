import type { Basvuru } from "./api";
import { formatBirth, formatDateTime, formatExamDate } from "@/lib/format";
import { formatPhone } from "@/lib/validation";
import { site } from "@/lib/site";

const stamp = () => new Date().toISOString().slice(0, 10);

const sinavText = (b: Basvuru) => (b.sinav_tarih ? `${formatExamDate(b.sinav_tarih, false)} ${b.oturum}` : b.oturum);

export async function exportExcel(rows: Basvuru[]) {
  const XLSX = await import("xlsx");
  const data = rows.map((b) => ({
    "Başvuru No": b.id,
    "Başvuru Tarihi": formatDateTime(b.olusturma),
    "Sınav": b.sinav_baslik ?? "",
    "Sınav Tarihi": b.sinav_tarih ? formatExamDate(b.sinav_tarih) : "",
    "Oturum": b.oturum,
    "Öğrenci Adı": b.ogr_ad,
    "Öğrenci Soyadı": b.ogr_soyad,
    "Öğrenci T.C.": b.ogr_tc,
    "Öğrenci Doğum Tarihi": formatBirth(b.ogr_dogum),
    "Öğrenci Telefon": formatPhone(b.ogr_tel),
    "Öğrenci E-posta": b.ogr_eposta,
    "Öğrenci Adres": b.ogr_adres,
    "Sınıf": b.sinif,
    "Okul": b.okul,
    "Veli Adı": b.veli_ad,
    "Veli Soyadı": b.veli_soyad,
    "Veli T.C.": b.veli_tc,
    "Veli Doğum Tarihi": formatBirth(b.veli_dogum),
    "Veli Telefon": formatPhone(b.veli_tel),
    "Veli E-posta": b.veli_eposta,
    "Veli Adres": b.veli_adres,
    "KVKK Onayı": formatDateTime(b.kvkk_onay),
    "Açık Rıza": formatDateTime(b.riza_onay),
    "Sözleşme Onayı": formatDateTime(b.sozlesme_onay),
    "Veli Onayı": formatDateTime(b.veli_onay),
    "Metin Sürümü": b.metin_surumu,
  }));
  const ws = XLSX.utils.json_to_sheet(data);
  ws["!cols"] = Object.keys(data[0] ?? {}).map((k) => ({ wch: Math.max(12, k.length + 2) }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Başvurular");
  XLSX.writeFile(wb, `basvurular-${stamp()}.xlsx`);
}

function toBase64(buf: ArrayBuffer): string {
  let s = "";
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

export async function exportPdf(rows: Basvuru[], kurumAdi: string) {
  const [{ jsPDF }, { default: autoTable }, regular, bold] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
    fetch("/fonts/DejaVuSans.ttf").then((r) => r.arrayBuffer()),
    fetch("/fonts/DejaVuSans-Bold.ttf").then((r) => r.arrayBuffer()),
  ]);

  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  // Türkçe karakterler için gömülü yazı tipi
  doc.addFileToVFS("DejaVuSans.ttf", toBase64(regular));
  doc.addFont("DejaVuSans.ttf", "DejaVu", "normal");
  doc.addFileToVFS("DejaVuSans-Bold.ttf", toBase64(bold));
  doc.addFont("DejaVuSans-Bold.ttf", "DejaVu", "bold");
  doc.setFont("DejaVu", "bold");
  doc.setFontSize(14);
  doc.text(`${kurumAdi} – ${site.examName} Başvuruları`, 10, 12);
  doc.setFont("DejaVu", "normal");
  doc.setFontSize(9);
  doc.text(`Oluşturma: ${formatDateTime(new Date().toISOString())} • Toplam ${rows.length} başvuru`, 10, 18);

  autoTable(doc, {
    startY: 22,
    styles: { font: "DejaVu", fontSize: 7, cellPadding: 1.5, overflow: "linebreak" },
    headStyles: { fillColor: [124, 58, 237], textColor: 255, fontStyle: "bold" },
    alternateRowStyles: { fillColor: [245, 240, 255] },
    head: [["No", "Öğrenci", "T.C.", "Doğum", "Sınıf / Okul", "Öğrenci İletişim", "Veli", "Veli T.C.", "Veli İletişim", "Adres", "Sınav"]],
    body: rows.map((b) => [
      b.id,
      `${b.ogr_ad} ${b.ogr_soyad}`,
      b.ogr_tc,
      formatBirth(b.ogr_dogum),
      `${b.sinif}\n${b.okul}`,
      `${formatPhone(b.ogr_tel)}\n${b.ogr_eposta}`,
      `${b.veli_ad} ${b.veli_soyad}`,
      b.veli_tc,
      `${formatPhone(b.veli_tel)}\n${b.veli_eposta}`,
      b.ogr_adres,
      sinavText(b),
    ]),
    columnStyles: { 0: { cellWidth: 9 }, 2: { cellWidth: 20 }, 3: { cellWidth: 16 }, 7: { cellWidth: 20 }, 9: { cellWidth: 40 } },
    didDrawPage: () => {
      doc.setFontSize(7);
      doc.text(`Sayfa ${doc.getNumberOfPages()} • Gizli – kişisel veri içerir`, 10, doc.internal.pageSize.getHeight() - 5);
    },
  });

  doc.save(`basvurular-${stamp()}.pdf`);
}
