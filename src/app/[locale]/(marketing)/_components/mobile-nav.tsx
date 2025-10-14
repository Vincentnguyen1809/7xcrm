'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';

interface MobileNavProps {
  items: { href: string; label: string }[];
  placeholder: string;
}

export function MobileNav({ items, placeholder }: MobileNavProps) {
  const router = useRouter();
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const target = event.target.value;
    if (target) {
      router.push(target);
    }
  };

  return (
    <select
      className="rounded-md border border-border bg-transparent px-2 py-1 text-xs font-medium sm:hidden"
      onChange={handleChange}
      defaultValue=""
      aria-label={placeholder}
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {items.map((item) => (
        <option key={item.href} value={item.href}>
          {item.label}
        </option>
      ))}
    </select>
  );
}
