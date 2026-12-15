'use client';

import React from 'react';

export const PrintButton: React.FC = () => {
  return (
    <button onClick={() => window.print()} className="btn-ink">
      Print / PDF ↓
    </button>
  );
};
