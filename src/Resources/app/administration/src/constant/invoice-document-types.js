// ZUGFeRD invoices draw their number from the same `document_invoice` number range
// as the classic invoice, so all three count as an invoice here.
export default [
    'invoice',
    'zugferd_invoice',
    'zugferd_embedded_invoice',
];
