export function generateDocumentNumber(): string {
  return `DOC-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
}

