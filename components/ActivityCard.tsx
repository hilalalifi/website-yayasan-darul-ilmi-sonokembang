import Link from 'next/link';
import type { Activity } from '@/lib/types';

export function formatDate(dateStr: string | null): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-emerald-800/10 bg-white shadow-sm transition hover:shadow-md">
      {activity.cover_url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={activity.cover_url} alt={activity.judul} className="h-44 w-full object-cover" loading="lazy" />
      ) : (
        <div className="flex h-44 w-full items-center justify-center bg-emerald-800/10 text-emerald-800">
          <span className="font-arabic text-3xl" dir="rtl" lang="ar">دار العلم</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs">
          {activity.kategori && (
            <span className="rounded-full bg-emerald-800 px-2.5 py-1 font-semibold text-white">{activity.kategori}</span>
          )}
          <time className="text-slate-500">{formatDate(activity.tanggal_publikasi)}</time>
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug text-ink">{activity.judul}</h3>
        {activity.ringkasan && <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{activity.ringkasan}</p>}
        <Link
          href={`/aktivitas/${activity.id}`}
          className="mt-4 text-sm font-bold text-emerald-800 hover:text-gold-600 hover:underline"
        >
          Baca Selengkapnya →
        </Link>
      </div>
    </article>
  );
}
