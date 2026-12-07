'use client';

import { useState } from 'react';
import type { RSVPData, RSVPSubmission } from '@akarasa/types';
import { ScrollReveal } from '@akarasa/engine';
import { Button, Input, Textarea, Select, Label } from '@akarasa/ui';
import { cn } from '@akarasa/ui';

export interface RSVPProps {
  data: RSVPData;
  invitationId: string;
  guestToken?: string;
  onSubmit: (submission: RSVPSubmission) => Promise<void>;
  wishes?: Array<{ id: string; guestName: string; message: string; attendance: string; createdAt: string }>;
  className?: string;
}

export function RSVP({ data, invitationId, guestToken, onSubmit, wishes = [], className }: RSVPProps) {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    guestName: '',
    message: '',
    attendance: 'ATTENDING' as 'ATTENDING' | 'NOT_ATTENDING' | 'MAYBE',
    paxCount: 1,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({
        invitationId,
        guestName: form.guestName,
        message: form.message,
        attendance: form.attendance,
        paxCount: form.paxCount,
        guestToken,
      });
      setSuccess(true);
      setForm({ guestName: '', message: '', attendance: 'ATTENDING', paxCount: 1 });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={cn('bg-akar-putih px-6 py-16', className)} id="rsvp">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal direction="up" className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl text-akar-gelap">RSVP &amp; Ucapan</h2>
          <p className="text-netral-700 mt-3">Konfirmasi kehadiran dan berikan ucapan untuk kami</p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={100}>
          <form onSubmit={handleSubmit} className="grid gap-4 bg-akar-krem/40 p-6 sm:p-8 rounded-2xl">
            <div>
              <Label htmlFor="rsvp-name">Nama</Label>
              <Input
                id="rsvp-name"
                required
                value={form.guestName}
                onChange={(e) => setForm((f) => ({ ...f, guestName: e.target.value }))}
                placeholder="Nama lengkap Anda"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="rsvp-attendance">Kehadiran</Label>
                <Select
                  id="rsvp-attendance"
                  value={form.attendance}
                  onChange={(e) => setForm((f) => ({ ...f, attendance: e.target.value as never }))}
                >
                  {data.attendanceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </Select>
              </div>
              <div>
                <Label htmlFor="rsvp-pax">Jumlah Hadir</Label>
                <Select
                  id="rsvp-pax"
                  value={String(form.paxCount)}
                  onChange={(e) => setForm((f) => ({ ...f, paxCount: Number(e.target.value) }))}
                >
                  <option value="1">1 Orang</option>
                  <option value="2">2 Orang</option>
                  <option value="3">3 Orang</option>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="rsvp-message">Ucapan & Doa</Label>
              <Textarea
                id="rsvp-message"
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tulis ucapan dan doa terbaik Anda..."
                rows={4}
              />
            </div>

            <Button type="submit" disabled={submitting} fullWidth>
              {submitting ? 'Mengirim...' : success ? 'Terkirim ✓' : data.submitLabel}
            </Button>
            {success && (
              <p className="text-center text-sm text-daun-hijau">
                Terima kasih atas ucapan dan konfirmasi kehadiran Anda!
              </p>
            )}
          </form>
        </ScrollReveal>

        {data.wishesEnabled && wishes.length > 0 && (
          <ScrollReveal direction="up" delay={200} className="mt-10">
            <h3 className="font-display text-2xl text-akar-gelap mb-5 text-center">Ucapan Tamu</h3>
            <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2">
              {wishes.map((w) => (
                <div key={w.id} className="bg-akar-krem/30 p-4 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-akar-tanah">{w.guestName}</p>
                    <span className={cn(
                      'text-xs px-2 py-0.5 rounded-full',
                      w.attendance === 'ATTENDING' && 'bg-daun-hijau/15 text-daun-hijau',
                      w.attendance === 'NOT_ATTENDING' && 'bg-bunga-merah/15 text-bunga-merah',
                      w.attendance === 'MAYBE' && 'bg-akar-pasir/40 text-akar-kayu',
                    )}>
                      {w.attendance === 'ATTENDING' ? 'Hadir' : w.attendance === 'NOT_ATTENDING' ? 'Tidak Hadir' : 'Masih Ragu'}
                    </span>
                  </div>
                  <p className="text-sm text-netral-700 leading-relaxed">{w.message}</p>
                  <p className="text-xs text-netral-500 mt-2">
                    {new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(w.createdAt))}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
