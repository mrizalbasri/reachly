// Isi database KOSONG dengan data contoh fiktif. Jalankan: pnpm db:seed
import { config } from 'dotenv'
import { drizzle } from 'drizzle-orm/node-postgres'
import { calculateRoiMetrics } from '../utils/formatters.ts'
import * as schema from './schema.ts'

config({ path: ['.env.local', '.env'] })

const { kols, campaigns, campaignKols, pipelineEntries, pipelineLogs, performanceRecords } = schema
const db = drizzle(process.env.DATABASE_URL!, { schema })

const daysFromNow = (days: number) => new Date(Date.now() + days * 24 * 60 * 60 * 1000)

const kolData = [
  { name: 'Nadya Contoh', platform: 'Instagram', username: '@nadya.demo', niche: 'Beauty', followers: 420000, engagementRate: '4.2', ratePerPost: '8500000', contact: 'nadya@example.com', notes: 'Fokus ulasan skincare lokal.' },
  { name: 'Radit Contoh', platform: 'YouTube', username: '@radit.demo', niche: 'Tech', followers: 890000, engagementRate: '5.1', ratePerPost: '18000000', contact: 'radit@example.com', notes: 'Video ulasan gadget mendalam.' },
  { name: 'Sari Contoh', platform: 'TikTok', username: '@sari.demo', niche: 'Culinary', followers: 1250000, engagementRate: '7.8', ratePerPost: '12000000', contact: 'sari@example.com', notes: 'Konten resep singkat 60 detik.' },
  { name: 'Bimo Contoh', platform: 'Instagram', username: '@bimo.demo', niche: 'Fitness', followers: 210000, engagementRate: '3.9', ratePerPost: '5000000', contact: 'bimo@example.com', notes: 'Cocok untuk produk olahraga.' },
  { name: 'Laras Contoh', platform: 'TikTok', username: '@laras.demo', niche: 'Fashion', followers: 675000, engagementRate: '6.4', ratePerPost: '9500000', contact: 'laras@example.com', notes: 'Spesialis konten OOTD.' },
  { name: 'Dimas Contoh', platform: 'YouTube', username: '@dimas.demo', niche: 'Gaming', followers: 1520000, engagementRate: '5.6', ratePerPost: '22000000', contact: 'dimas@example.com', notes: 'Live streaming tiap akhir pekan.' },
  { name: 'Putri Contoh', platform: 'Instagram', username: '@putri.demo', niche: 'Parenting', followers: 180000, engagementRate: '4.8', ratePerPost: '4500000', contact: 'putri@example.com', notes: 'Audiens ibu muda.' },
  { name: 'Yoga Contoh', platform: 'Twitter', username: '@yoga.demo', niche: 'Finance', followers: 95000, engagementRate: '2.7', ratePerPost: '3000000', contact: 'yoga@example.com', notes: 'Utas edukasi keuangan.' },
]

const campaignData = [
  { name: 'Peluncuran Serum Lokal', startDate: daysFromNow(-30), endDate: daysFromNow(365), totalBudget: '60000000' },
  { name: 'Promo Gadget Akhir Tahun', startDate: daysFromNow(-14), endDate: daysFromNow(365), totalBudget: '85000000' },
  { name: 'Festival Kuliner Nusantara', startDate: daysFromNow(-90), endDate: daysFromNow(-30), totalBudget: '40000000' },
]

type Status = (typeof schema.pipelineStatusEnum.enumValues)[number]

// kol & campaign = indeks ke array di atas
const pipelineData: Array<{ kol: number; campaign: number | null; status: Status; notes: string; deadline?: number; perf?: [number, number, number] }> = [
  { kol: 0, campaign: 0, status: 'posting', notes: 'Reels kedua menunggu persetujuan.', deadline: 30, perf: [310000, 14200, 420] },
  { kol: 4, campaign: 0, status: 'deal', notes: 'Kontrak sudah ditandatangani.', deadline: 45, perf: [265000, 17800, 310] },
  { kol: 1, campaign: 1, status: 'nego', notes: 'Meminta paket 2 video.', deadline: 60 },
  { kol: 5, campaign: 1, status: 'deal', notes: 'Slot live streaming dikunci.', deadline: 75, perf: [720000, 39500, 860] },
  { kol: 2, campaign: 2, status: 'selesai', notes: 'Laporan akhir sudah diterima.', perf: [980000, 76000, 1540] },
  { kol: 3, campaign: null, status: 'outreach', notes: 'Pesan pertama sudah dikirim.' },
  { kol: 6, campaign: null, status: 'prospek', notes: 'Kandidat untuk produk bayi.' },
  { kol: 7, campaign: null, status: 'prospek', notes: 'Perlu cek kualitas audiens.' },
]

const existing = await db.select({ id: kols.id }).from(kols).limit(1)
if (existing.length > 0) {
  console.log('Database sudah berisi data KOL, seed dibatalkan.')
  process.exit(0)
}

await db.transaction(async (tx) => {
  const kolRows = await tx.insert(kols).values(kolData).returning()
  const campaignRows = await tx.insert(campaigns).values(campaignData).returning()

  for (const item of pipelineData) {
    const kol = kolRows[item.kol]
    const campaignId = item.campaign === null ? null : campaignRows[item.campaign].id

    const [entry] = await tx
      .insert(pipelineEntries)
      .values({ kolId: kol.id, campaignId, status: item.status, notes: item.notes, deadline: item.deadline ? daysFromNow(item.deadline) : null })
      .returning()
    await tx.insert(pipelineLogs).values({ pipelineEntryId: entry.id, toStatus: item.status, notes: item.notes })

    if (campaignId) {
      const [allocation] = await tx
        .insert(campaignKols)
        .values({ campaignId, kolId: kol.id, allocatedBudget: kol.ratePerPost, status: item.status })
        .returning()

      if (item.perf) {
        const [views, engagement, conversions] = item.perf
        await tx.insert(performanceRecords).values({
          campaignKolId: allocation.id,
          views,
          engagement,
          conversions,
          ...calculateRoiMetrics(Number(kol.ratePerPost), views, engagement),
        })
      }
    }
  }
})

console.log(`Selesai: ${kolData.length} KOL, ${campaignData.length} kampanye, ${pipelineData.length} pipeline.`)
process.exit(0)
