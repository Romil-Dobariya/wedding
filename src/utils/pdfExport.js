/**
 * Lazy-loaded PDF download helper so html2canvas & jspdf are loaded only on demand.
 */
export async function downloadWeddingPdf(elementId, fileName = 'Wedding-Invitation.pdf') {
  const el = document.getElementById(elementId)
  if (!el) throw new Error('Invitation card not found.')

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ])

  const canvas = await html2canvas(el, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#FFF9F0',
    logging: false,
  })

  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'px',
    format: [canvas.width / 2, canvas.height / 2],
  })
  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2)
  pdf.save(fileName)
}
