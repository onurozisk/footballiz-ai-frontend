'use client';

import { useState } from 'react';

export default function SearchBar() {
  return (
      <input
        className="w-full px-4 py-2 rounded border border-gray-300"
        type="text"
        placeholder="Search for players..."
      />
  );
}
