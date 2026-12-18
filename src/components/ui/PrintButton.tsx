'use client';

import { FiPrinter } from 'react-icons/fi';

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="action">
      <FiPrinter aria-hidden /> Cetak / Simpan PDF
    </button>
  );
}
