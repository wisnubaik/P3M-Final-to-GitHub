import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import { useAdminSession } from '@/components/admin/AdminSessionContext';
import { cmsFetch } from '@/lib/cms-fetch';
import { managedRequest } from '@/components/admin/managed-site';

type Tab = 'all' | 'used' | 'unused' | 'trash';
type FileRow = { id: string; name: string; originalName: string | null; size: number; createdAt: string; visibility: string; missing: boolean; state: 'used' | 'unused' | 'trash'; usedIn: string[]; usedInMore: number; historyOnly: boolean; historyIn: string[]; uncertain: boolean; conflict: boolean; canTrash: boolean; canPurge: boolean };
type Library = { quotaBytes: number; totalBytes: number; counts: Record<Tab, number>; bytes: { used: number; unused: number; trash: number }; uncertain: boolean; missingCount: number; orphans: { count: number; bytes: number }; total: number; page: number; last: number; perPage: number; files: FileRow[] };
type Outcome = { done: number; freedBytes: number; skipped: { id: string; name: string | null; reason: string }[] };
type Action = 'trash' | 'restore' | 'purge';

const TABS: { key: Tab; label: string }[] = [{ key: 'all', label: 'Semua' }, { key: 'used', label: 'Digunakan' }, { key: 'unused', label: 'Tidak digunakan' }, { key: 'trash', label: 'Sampah' }];
const PER_PAGE_OPTIONS = [10, 25, 50, 100];
function pageList(current: number, last: number): (number | '…')[] {
    const pages = [...new Set([1, last, current - 1, current, current + 1].filter(n => n >= 1 && n <= last))].sort((a, b) => a - b);
    const out: (number | '…')[] = [];
    pages.forEach((n, i) => { if (i > 0 && n - pages[i - 1] > 1) out.push('…'); out.push(n); });
    return out;
}
const formatSize = (bytes: number) => bytes >= 1048576 ? `${(bytes / 1048576).toLocaleString('id-ID', { maximumFractionDigits: 2 })} MB` : `${Math.max(bytes > 0 ? 1 : 0, Math.round(bytes / 1024)).toLocaleString('id-ID')} KB`;
const formatDate = (value: string) => { const date = new Date(value.replace(' ', 'T')); return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }); };
const isImage = (name: string) => /\.(jpe?g|png|gif|webp|svg)$/i.test(name);

function Thumb({ row }: { row: FileRow }) {
    const [failed, setFailed] = useState(false);
    const box = { width: 44, height: 44, flex: 'none' as const };
    if (row.missing) return <span title="File tidak ada di folder unggahan server" style={{ ...box, display: 'grid', placeItems: 'center', border: '1px dashed #cbd5dd', color: '#a9362c', fontSize: 10, fontWeight: 600 }}>Tak ada</span>;
    if (isImage(row.name) && !failed) return <img src={`/uploads/${row.name}`} alt="" loading="lazy" width={44} height={44} onError={() => setFailed(true)} style={{ ...box, objectFit: 'cover', border: '1px solid #e8ecf0' }} />;
    return <span className="cms-status">{row.name.split('.').pop()?.toUpperCase()}</span>;
}

function Library() {
    const me = useAdminSession();
    const [tab, setTab] = useState<Tab>('all');
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(25);
    const [query, setQuery] = useState('');
    const [draft, setDraft] = useState('');
    const [data, setData] = useState<Library | null>(null);
    const [selected, setSelected] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState<{ text: string; skipped: Outcome['skipped'] } | null>(null);
    const [confirm, setConfirm] = useState<{ ids: string[]; size: number; history: boolean } | null>(null);

    const load = useCallback(async (nextTab: Tab, nextPage: number, nextQuery: string, nextPerPage: number) => {
        setLoading(true); setError('');
        try {
            const response = await cmsFetch(`/api/admin/upload-library?tab=${nextTab}&page=${nextPage}&q=${encodeURIComponent(nextQuery)}&perPage=${nextPerPage}`);
            const result = await response.json();
            if (!response.ok) throw new Error(result.message || result.error || 'Pustaka berkas belum dapat dimuat.');
            setData(result); setSelected(new Set());
        } catch (e) { setError((e as Error).message); }
        finally { setLoading(false); }
    }, []);
    useEffect(() => { void load(tab, page, query, perPage); }, [load, tab, page, query, perPage]);

    async function run(action: Action, ids: string[], acknowledgeHistory = false) {
        if (busy || ids.length === 0) return;
        setBusy(true); setError(''); setMessage(null); setConfirm(null);
        try {
            const result: Outcome = await managedRequest(`/api/admin/upload-library/${action}`, 'POST', { ids, acknowledgeHistory });
            const text = action === 'trash' ? `${result.done} berkas dipindahkan ke Sampah.` : action === 'restore' ? `${result.done} berkas dipulihkan.` : `${result.done} berkas dihapus permanen. Ruang ${formatSize(result.freedBytes)} dikembalikan.`;
            setMessage({ text, skipped: result.skipped });
            await load(tab, page, query, perPage);
        } catch (e) { setError((e as Error).message); }
        finally { setBusy(false); }
    }

    const rows = data?.files ?? [];
    const picked = useMemo(() => rows.filter(row => selected.has(row.id)), [rows, selected]);
    const trashable = picked.filter(row => row.canTrash), restorable = picked.filter(row => row.state === 'trash'), purgeable = picked.filter(row => row.canPurge);
    const askPurge = (items: FileRow[]) => setConfirm({ ids: items.map(row => row.id), size: items.reduce((sum, row) => sum + row.size, 0), history: items.some(row => row.historyIn.length > 0) });
    const toggle = (id: string) => setSelected(current => { const next = new Set(current); if (next.has(id)) next.delete(id); else next.add(id); return next; });
    const percent = data ? Math.min(100, (data.totalBytes / Math.max(1, data.quotaBytes)) * 100) : 0;
    const search = (event: FormEvent) => { event.preventDefault(); setPage(1); setQuery(draft.trim()); };

    return <>
        <div className="cms-heading"><div><div className="cms-overline">Pengelolaan situs</div><h1>Pustaka Berkas</h1><p>Kelola berkas unggahan CMS dan kembalikan ruang penyimpanan server. Berkas yang masih dipakai halaman situs tidak dapat dihapus.</p></div></div>
        {data && <section className="cms-panel" aria-label="Ringkasan penyimpanan">
            <p className="font-semibold">{formatSize(data.totalBytes)} dari {formatSize(data.quotaBytes)} terpakai ({data.counts.all} berkas)</p>
            <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(percent)} style={{ height: 8, background: '#e8ecf0', borderRadius: 4, margin: '10px 0' }}><div style={{ width: `${percent}%`, height: '100%', borderRadius: 4, background: percent >= 90 ? '#a9362c' : '#173f64' }} /></div>
            <p className="cms-help">Dapat dikembalikan: {formatSize(data.bytes.trash)} di Sampah (setelah dihapus permanen) dan {formatSize(data.bytes.unused)} berkas tidak digunakan. Berkas di Sampah masih memakan ruang sampai dihapus permanen.</p>
            {percent >= 90 && <p className="cms-notice error">Penyimpanan hampir penuh. Hapus berkas yang tidak digunakan atau hubungi pengelola server.</p>}
            {data.uncertain && <p className="cms-notice">Ada cadangan terenkripsi yang tidak dapat dibaca. Berkas belum dapat dipastikan tidak terpakai, jadi penghapusan permanen dinonaktifkan.</p>}
            {data.missingCount > 0 && <p className="cms-notice">{data.missingCount} berkas tercatat di database tetapi tidak ada di folder unggahan server (<code>storage/app/private/uploads</code>), jadi gambarnya tidak dapat ditampilkan. Pada server lokal, salin isi folder tersebut dari server utama.</p>}
            {data.orphans.count > 0 && <p className="cms-notice">Ditemukan {data.orphans.count} berkas ({formatSize(data.orphans.bytes)}) di folder unggahan server yang tidak tercatat di database. Hubungi pengelola server untuk memeriksanya.</p>}
        </section>}
        <div className="cms-toolbar" role="tablist" aria-label="Status berkas">
            {TABS.map(item => <button key={item.key} type="button" role="tab" aria-selected={tab === item.key} className={`cms-button${tab === item.key ? ' primary' : ''}`} onClick={() => { setTab(item.key); setPage(1); }}>{item.label}{data ? ` (${data.counts[item.key]})` : ''}</button>)}
        </div>
        <form className="cms-toolbar" onSubmit={search} role="search"><input className="cms-input" type="search" aria-label="Cari berkas" placeholder="Cari nama berkas" value={draft} maxLength={100} onChange={event => setDraft(event.target.value)} /><button className="cms-button">Cari</button>
            <label className="flex items-center gap-2 text-sm whitespace-nowrap">Tampilkan
                <select className="cms-input" style={{ width: 'auto' }} aria-label="Jumlah berkas per halaman" value={perPage} onChange={event => { setPerPage(Number(event.target.value)); setPage(1); }}>{PER_PAGE_OPTIONS.map(option => <option key={option} value={option}>{option} per halaman</option>)}</select>
            </label></form>
        {error && <div className="cms-notice error" role="alert">{error}</div>}
        {message && <div className="cms-notice success" role="status"><p>{message.text}</p>{message.skipped.length > 0 && <><p className="mt-2 font-semibold">{message.skipped.length} berkas tidak diproses:</p><ul className="list-disc pl-5">{message.skipped.slice(0, 5).map(item => <li key={item.id}>{item.name ? <span className="break-all">{item.name}: </span> : null}{item.reason}</li>)}</ul></>}</div>}
        {picked.length > 0 && <div className="cms-actions mb-3" role="group" aria-label="Tindakan untuk berkas terpilih"><span className="text-sm">{picked.length} dipilih</span>
            {trashable.length > 0 && <button type="button" className="cms-button small" disabled={busy} onClick={() => void run('trash', trashable.map(row => row.id))}>Pindahkan ke Sampah ({trashable.length})</button>}
            {restorable.length > 0 && <button type="button" className="cms-button small" disabled={busy} onClick={() => void run('restore', restorable.map(row => row.id))}>Pulihkan ({restorable.length})</button>}
            {me.role === 'SUPERADMIN' && purgeable.length > 0 && <button type="button" className="cms-button small danger" disabled={busy} onClick={() => askPurge(purgeable)}>Hapus permanen ({purgeable.length})</button>}
        </div>}
        <div className="cms-table-wrap" aria-busy={loading}>
            <table className="cms-table"><thead><tr>
                <th style={{ width: 44 }}><input type="checkbox" aria-label="Pilih semua berkas di halaman ini" checked={rows.length > 0 && selected.size === rows.length} onChange={event => setSelected(event.target.checked ? new Set(rows.map(row => row.id)) : new Set())} /></th>
                <th>Berkas</th><th>Ukuran</th><th>Diunggah</th><th>Status</th><th><span className="sr-only">Tindakan</span></th></tr></thead>
                <tbody>
                    {rows.map(row => <tr key={row.id}>
                        <td style={{ minWidth: 0, width: 44 }}><input type="checkbox" aria-label={`Pilih ${row.originalName ?? row.name}`} checked={selected.has(row.id)} onChange={() => toggle(row.id)} /></td>
                        <td style={{ minWidth: 215 }}><div className="flex items-center gap-3"><Thumb row={row} /><div className="min-w-0"><strong className="break-all">{row.originalName ?? row.name}</strong><span className="cms-url">{row.originalName ? row.name : 'Nama asli tidak tercatat'}</span></div></div></td>
                        <td className="whitespace-nowrap">{formatSize(row.size)}</td>
                        <td className="whitespace-nowrap">{formatDate(row.createdAt)}</td>
                        <td>
                            {row.state === 'used' && <><span className="cms-status live">Digunakan</span><span className="cms-url">Dipakai di: {row.usedIn.join(', ')}{row.usedInMore > 0 ? ` dan ${row.usedInMore} lainnya` : ''}</span></>}
                            {row.state === 'unused' && <><span className="cms-status draft">Tidak digunakan</span>{row.historyOnly && <span className="cms-url">Hanya tercatat di: {row.historyIn.join(', ')}</span>}{row.uncertain && <span className="cms-url">Belum dapat dipastikan: ada cadangan yang tidak terbaca.</span>}</>}
                            {row.state === 'trash' && <><span className="cms-status">Di Sampah</span>{row.conflict && <span className="cms-url">Masih dirujuk: {row.usedIn.join(', ')}. Pulihkan berkas ini.</span>}</>}
                            {row.missing && <span className="cms-url" style={{ color: '#a9362c' }}>{row.state === 'used' ? 'Peringatan: halaman memakai berkas ini, tetapi file-nya tidak ada di folder unggahan server. Gambar atau dokumen di halaman itu akan rusak.' : 'File tidak ada di folder unggahan server.'}</span>}
                        </td>
                        <td><div className="cms-actions">
                            {!row.missing && <a className="cms-link text-sm" href={`/uploads/${row.name}`} target="_blank" rel="noopener noreferrer">Buka</a>}
                            {row.canTrash && <button type="button" className="cms-button small" disabled={busy} onClick={() => void run('trash', [row.id])}>Ke Sampah</button>}
                            {row.state === 'trash' && !row.missing && <button type="button" className="cms-button small" disabled={busy} onClick={() => void run('restore', [row.id])}>Pulihkan</button>}
                            {row.canPurge && <button type="button" className="cms-button small danger" disabled={busy} onClick={() => askPurge([row])}>Hapus permanen</button>}
                        </div></td>
                    </tr>)}
                    {!loading && rows.length === 0 && <tr><td colSpan={6}>{query ? 'Tidak ada berkas yang cocok dengan pencarian.' : 'Belum ada berkas pada kategori ini.'}</td></tr>}
                </tbody>
            </table>
        </div>
        {data && data.total > 0 && <nav className="my-3 flex flex-wrap items-center justify-between gap-3" aria-label="Navigasi halaman">
            <p className="text-sm">Menampilkan {(data.page - 1) * data.perPage + 1}–{Math.min(data.total, data.page * data.perPage)} dari {data.total} berkas</p>
            {data.last > 1 && <div className="cms-actions">
                <button type="button" className="cms-button small" disabled={loading || data.page <= 1} onClick={() => setPage(data.page - 1)}>Sebelumnya</button>
                {pageList(data.page, data.last).map((item, index) => item === '…' ? <span key={`gap-${index}`} aria-hidden="true">…</span> : <button key={item} type="button" className={`cms-button small${item === data.page ? ' primary' : ''}`} aria-current={item === data.page ? 'page' : undefined} aria-label={`Halaman ${item}`} disabled={loading} onClick={() => setPage(item)}>{item}</button>)}
                <button type="button" className="cms-button small" disabled={loading || data.page >= data.last} onClick={() => setPage(data.page + 1)}>Berikutnya</button>
            </div>}
        </nav>}
        <p className="cms-help my-4">Berkas tanpa rujukan di situs masih mungkin dipakai lewat tautan di luar situs, misalnya yang dibagikan lewat WhatsApp atau surel. Karena itu berkas dipindahkan ke Sampah lebih dulu. Hapus permanen hanya dapat dilakukan Superadmin dan benar-benar menghapus berkas dari server.</p>
        <ConfirmDialog open={confirm !== null} title="Hapus permanen?" confirmLabel="Hapus permanen"
            message={confirm ? `${confirm.ids.length} berkas (${formatSize(confirm.size)}) akan dihapus dari server dan tidak dapat dipulihkan.${confirm.history ? ' Sebagian masih tercatat di riwayat revisi atau cadangan. Jika data tersebut dipulihkan kelak, tautan ke berkas ini akan rusak.' : ''}` : ''}
            onConfirm={() => confirm && void run('purge', confirm.ids, confirm.history)} onCancel={() => setConfirm(null)} />
    </>;
}

export default function UploadLibrary() {
    return <AdminLayout><Library /></AdminLayout>;
}
