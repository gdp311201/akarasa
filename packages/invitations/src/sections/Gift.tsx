'use client';

import { useState } from 'react';
import type { GiftData, GiftItem } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { Button } from '@akarasa/ui';
import { cn } from '@akarasa/ui';

export interface GiftProps {
  data: GiftData;
  className?: string;
}

export function Gift({ data, className }: GiftProps) {
  const [revealed, setRevealed] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (item: GiftItem) => {
    if (item.type !== 'bank-transfer') return;
    try {
      await navigator.clipboard.writeText(item.accountNumber);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      // ignore — clipboard may be blocked
    }
  };

  return (
    <div className={cn('bg-akar-krem px-6 py-16', className)} id="gift">
      <div className="max-w-2xl mx-auto">
        <ScrollReveal direction="fade" className="text-center mb-8">
          <h2 className="font-display text-3xl sm:text-4xl text-akar-gelap">Wedding Gift</h2>
          {data.note && <p className="text-netral-700 mt-3 leading-relaxed">{data.note}</p>}
        </ScrollReveal>

        <ScrollReveal direction="up" className="text-center mb-8">
          <Button variant="outline" onClick={() => setRevealed((r) => !r)}>
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
              <path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 010-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 000-5C13 2 12 7 12 7z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
            {data.sendGiftLabel ?? 'Kirim Hadiah'}
          </Button>
        </ScrollReveal>

        {revealed && (
          <div className="grid gap-4 sm:grid-cols-2">
            {data.items.map((item, idx) => (
              <ScrollReveal key={item.id} direction="up" delay={idx * 80}>
                <GiftCard item={item} copiedId={copiedId} onCopy={() => handleCopy(item)} copyLabel={data.copyRekeningLabel} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function GiftCard({ item, copiedId, onCopy, copyLabel }: {
  item: GiftItem;
  copiedId: string | null;
  onCopy: () => void;
  copyLabel?: string;
}) {
  if (item.type === 'bank-transfer') {
    return (
      <div className="bg-akar-putih rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <p className="font-display text-xl text-akar-tanah">{item.bankName}</p>
          {item.bankLogo && <img src={item.bankLogo} alt={item.bankName} className="h-8" />}
        </div>
        <p className="text-xs text-netral-500 mb-1">No. Rekening</p>
        <p className="font-mono text-lg text-akar-gelap mb-2 tracking-wider">{item.accountNumber}</p>
        <p className="text-sm text-netral-700 mb-4">a.n. {item.accountName}</p>
        <Button variant="primary" size="sm" fullWidth onClick={onCopy}>
          {copiedId === item.id ? 'Berhasil Disalin ✓' : (copyLabel ?? 'Salin Rekening')}
        </Button>
      </div>
    );
  }

  if (item.type === 'physical') {
    return (
      <div className="bg-akar-putih rounded-2xl p-5 shadow-sm">
        <p className="font-display text-xl text-akar-tanah mb-3">Kirim Hadiah Fisik</p>
        <p className="text-sm font-medium text-akar-gelap">{item.recipientName}</p>
        {item.phoneNumber && <p className="text-sm text-netral-700 mt-1">{item.phoneNumber}</p>}
        <p className="text-sm text-netral-700 mt-2 leading-relaxed">{item.address}</p>
        {(item.city || item.postalCode) && (
          <p className="text-sm text-netral-700">{item.city} {item.postalCode}</p>
        )}
      </div>
    );
  }

  if (item.type === 'ewallet') {
    return (
      <div className="bg-akar-putih rounded-2xl p-5 shadow-sm">
        <p className="font-display text-xl text-akar-tanah mb-3">{item.walletType}</p>
        <p className="text-sm text-netral-700">{item.number}</p>
        {item.qrCode && <img src={item.qrCode} alt={`QR ${item.walletType}`} className="mt-3 h-32 w-32 mx-auto" />}
      </div>
    );
  }

  // registry
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-akar-putih rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
    >
      <p className="font-display text-xl text-akar-tanah mb-2">{item.label}</p>
      <p className="text-sm text-akar-tanah hover:underline">Buka Registry →</p>
    </a>
  );
}
