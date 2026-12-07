import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { db } from '@akarasa/db';
import { SiteHeader } from '@/components/marketing/SiteHeader';
import { Container, Button } from '@akarasa/ui';
import Link from 'next/link';
import { formatRupiah } from '@akarasa/config';
import { TIERS, ADDONS } from '@akarasa/config';

export const metadata = { title: 'Checkout' };

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ tier?: string; template?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const { tier: tierCode, template } = await searchParams;
  const tier = TIERS.find((t) => t.code === tierCode) ?? TIERS[1]!;

  return (
    <>
      <SiteHeader />
      <main className="bg-akar-krem/30 min-h-screen py-12">
        <Container size="narrow">
          <h1 className="font-display text-3xl text-akar-gelap mb-2">Checkout</h1>
          <p className="text-netral-700 mb-8">Periksa pesanan Anda sebelum bayar.</p>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-akar-putih p-6 border border-netral-300/40">
              <h2 className="font-display text-xl text-akar-gelap mb-4">Paket & Add-on</h2>

              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-akar-gelap">{tier.name}</p>
                    <p className="text-xs text-netral-500">Tier {tier.code}</p>
                  </div>
                  <p className="font-medium text-akar-tanah">{formatRupiah(tier.activePrice ?? tier.price)}</p>
                </div>
              </div>

              <h3 className="font-display text-lg text-akar-gelap mt-6 mb-3">Add-on opsional</h3>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {ADDONS.map((addon) => (
                  <label key={addon.slug} className="flex items-start gap-3 p-3 rounded-lg border border-netral-300/40 hover:bg-akar-krem/30 cursor-pointer">
                    <input type="checkbox" className="mt-1" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-akar-gelap">{addon.name}</p>
                      <p className="text-xs text-netral-500">{addon.description}</p>
                    </div>
                    <p className="text-sm font-medium text-akar-tanah">+{formatRupiah(addon.price)}</p>
                  </label>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-akar-putih p-6 border border-netral-300/40 h-fit">
              <h2 className="font-display text-xl text-akar-gelap mb-4">Ringkasan</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-netral-700">{tier.name}</span><span className="text-akar-tanah">{formatRupiah(tier.activePrice ?? tier.price)}</span></div>
                <div className="flex justify-between"><span className="text-netral-700">Add-on</span><span className="text-akar-tanah">{formatRupiah(0)}</span></div>
                <div className="border-t border-netral-300/40 pt-2 mt-2 flex justify-between font-medium">
                  <span className="text-akar-gelap">Total</span>
                  <span className="text-akar-gelap text-lg">{formatRupiah(tier.activePrice ?? tier.price)}</span>
                </div>
              </div>

              <Button fullWidth className="mt-6" asChild={false}>
                Bayar dengan Midtrans
              </Button>
              <p className="text-xs text-netral-500 mt-3 text-center">
                Pembayaran via BCA, Mandiri, GoPay, OVO, QRIS, Alfamart, Indomaret.
              </p>
            </div>
          </div>
        </Container>
      </main>
    </>
  );
}
