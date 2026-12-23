import PDFDocument from 'pdfkit'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { widelki } from './kwota'
import { zKorekta } from './firma'

// Prawdziwy plik PDF generowany na serwerze (zamiast window.print, które na iOS jest zawodne).
// DejaVu Sans: jedna czcionka z pełnym zestawem polskich znaków oraz ⚠ i ✓.
const ACCENT = '#C85A2A'
const INK = '#1C1917'
const MUTED = '#78716C'
const LABEL = '#A8A29E'
const LINE = '#E7E0D8'

// firma (Pro): nazwa i kontakt wykonawcy zamiast logo WyceńTo oraz procentowa korekta cen.
export function buildQuotePdf(quote, firma = null) {
  const w = zKorekta(quote.wynik ?? {}, firma?.korekta)
  const t = (pl, en) => (w.rynek === 'uk' ? en : pl)
  const dir = join(process.cwd(), 'assets/fonts')
  const regular = readFileSync(join(dir, 'DejaVuSans.ttf'))
  const bold = readFileSync(join(dir, 'DejaVuSans-Bold.ttf'))

  const doc = new PDFDocument({ size: 'A4', margin: 42, info: { Title: `${t('Wycena', 'Estimate')} — ${quote.pomieszczenie} — ${quote.miasto}`, Author: firma?.nazwa || 'WyceńTo' } })
  doc.registerFont('R', regular)
  doc.registerFont('B', bold)

  const L = doc.page.margins.left
  const W = doc.page.width - L - doc.page.margins.right
  const bottom = () => doc.page.height - doc.page.margins.bottom - 30
  const ensure = (h) => { if (doc.y + h > bottom()) doc.addPage() }

  const label = (text) => {
    ensure(40)
    doc.moveDown(1.2).font('B').fontSize(8).fillColor(LABEL).text(text.toUpperCase(), L, doc.y, { characterSpacing: 1 })
    doc.moveDown(0.5)
  }

  // Nagłówek
  const top = doc.y
  let leftBottom = top + 28
  if (firma?.nazwa) {
    doc.font('B').fontSize(16).fillColor(INK).text(firma.nazwa, L, top, { width: W * 0.5 })
    if (firma.kontakt) doc.font('R').fontSize(9).fillColor(MUTED).text(firma.kontakt, L, doc.y + 2, { width: W * 0.5 })
    leftBottom = doc.y
  } else {
    doc.font('B').fontSize(20).fillColor(INK).text('Wyceń', L, top, { continued: true }).fillColor(ACCENT).text('To')
  }
  const rightX = L + W * 0.54
  const rightW = W * 0.46
  const date = new Date(quote.created_at ?? Date.now()).toLocaleDateString(t('pl-PL', 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric' })
  doc.font('B').fontSize(13).fillColor(INK).text(`${quote.pomieszczenie} · ${quote.miasto}`, rightX, top, { width: rightW, align: 'right' })
  doc.font('R').fontSize(9).fillColor(MUTED).text(date, rightX, doc.y + 2, { width: rightW, align: 'right' })
  const headerBottom = Math.max(doc.y, leftBottom, top + 28) + 10
  doc.moveTo(L, headerBottom).lineTo(L + W, headerBottom).lineWidth(1.5).strokeColor(ACCENT).stroke()
  doc.y = headerBottom

  // Analiza zdjęcia
  label(t('Analiza zdjęcia', 'What the photo shows'))
  const summary = String(w.summary ?? '')
  const sh = doc.font('R').fontSize(10).heightOfString(summary, { width: W - 24 }) + 22
  ensure(sh)
  const sy = doc.y
  doc.roundedRect(L, sy, W, sh, 6).fillAndStroke('#FAF8F5', LINE)
  doc.fillColor('#44403C').font('R').fontSize(10).text(summary, L + 12, sy + 11, { width: W - 24 })
  doc.y = sy + sh

  // Kosztorys
  label(t('Kosztorys', 'Cost breakdown'))
  for (const item of w.items ?? []) {
    const range = widelki(w, item.min, item.max)
    const nameW = W * 0.55
    const h = Math.max(doc.font('R').fontSize(10).heightOfString(String(item.name), { width: nameW }), 12) + 14
    ensure(h)
    const y = doc.y
    doc.fillColor(INK).font('R').fontSize(10).text(String(item.name), L, y + 7, { width: nameW })
    doc.font('B').fontSize(10).text(range, L + nameW, y + 7, { width: W - nameW, align: 'right' })
    doc.moveTo(L, y + h).lineTo(L + W, y + h).lineWidth(0.5).strokeColor(LINE).stroke()
    doc.y = y + h
  }
  ensure(34)
  const ty = doc.y + 6
  doc.roundedRect(L, ty, W, 26, 5).fill(INK)
  doc.fillColor('#FFFFFF').font('B').fontSize(11).text(t('Łącznie', 'Total'), L + 10, ty + 8, { width: W / 2 })
  doc.fillColor('#E8A07A').text(widelki(w, w.total_min, w.total_max), L + W / 2, ty + 8, { width: W / 2 - 10, align: 'right' })
  doc.y = ty + 26

  // Dwie kolumny: uwagi / co warto dodać
  const col = (title, items, mark, color, x, width, startY) => {
    doc.font('B').fontSize(8).fillColor(LABEL).text(title.toUpperCase(), x, startY, { width, characterSpacing: 1 })
    let y = startY + 18
    for (const line of items) {
      doc.font('R').fontSize(9.5)
      const h = doc.heightOfString(String(line), { width: width - 18 })
      doc.fillColor(color).text(mark, x, y, { width: 14 })
      doc.fillColor(INK).text(String(line), x + 18, y, { width: width - 18 })
      y += h + 6
    }
    return y
  }
  // „Na co uważać” jest pisane do właściciela mieszkania, więc nie trafia do raportu wysyłanego przez ekipę.
  const uwagi = firma?.nazwa ? [] : (w.uwagi ?? [])
  const dodac = w.co_warto_dodac ?? []
  const colW = uwagi.length ? (W - 24) / 2 : W
  const estimate = (arr) => arr.reduce((s, t) => s + doc.font('R').fontSize(9.5).heightOfString(String(t), { width: colW - 18 }) + 6, 18)
  doc.moveDown(1.2)
  ensure(Math.max(estimate(uwagi), estimate(dodac)))
  const cy = doc.y
  const y1 = uwagi.length ? col(t('Na co uważać', 'Watch out for'), uwagi, '⚠', '#D97706', L, colW, cy) : cy
  const y2 = !dodac.length ? cy : col(t('Warto dodać przy okazji', 'Worth adding now'), dodac, '✓', '#16A34A', uwagi.length ? L + colW + 24 : L, colW, cy)
  doc.y = Math.max(y1, y2)

  // Czas realizacji
  if (w.czas_realizacji) {
    ensure(54)
    const by = doc.y + 10
    doc.roundedRect(L, by, W, 40, 6).fillAndStroke('#F5EBE4', LINE)
    doc.fillColor(LABEL).font('B').fontSize(8).text(t('SZACOWANY CZAS REALIZACJI', 'ESTIMATED DURATION'), L + 12, by + 8, { characterSpacing: 1 })
    doc.fillColor(INK).font('B').fontSize(12).text(String(w.czas_realizacji), L + 12, by + 21)
    doc.y = by + 40
  }

  // Stopka
  ensure(40)
  doc.moveDown(2)
  const fy = doc.y
  doc.moveTo(L, fy).lineTo(L + W, fy).lineWidth(0.5).strokeColor(LINE).stroke()
  doc.font('R').fontSize(8).fillColor(LABEL).text(t('Wycena wygenerowana przez WyceńTo · wycento.app · Wycena ma charakter orientacyjny i nie stanowi oferty handlowej', 'Estimate by WyceńTo · wycento.app · For guidance only. This is not a quote or an offer.'), L, fy + 8, { width: W, align: 'center' })

  return new Promise((resolve, reject) => {
    const chunks = []
    doc.on('data', (c) => chunks.push(c))
    doc.on('end', () => resolve(Buffer.concat(chunks)))
    doc.on('error', reject)
    doc.end()
  })
}
