import { n as useToast, r as cmsFetch } from "./Toast-CstCxzCF.js";
import { r as ImageGallery, t as BlockView } from "./BlockView-BK8rHngu.js";
import { useEffect, useMemo, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/lib/archive-config.ts
/**
* Daftar SEMUA halaman situs lama (Google Sites, sites.google.com/pnm.ac.id/p3m)
* yang perlu di-backup ke ArchiveBlock, satu per satu, sebelum situs lama
* dimatikan. Nggak semuanya udah keisi. status di bawah nunjukin progress.
*
* "slug" di sini = value kolom `page` di ArchiveBlock, dan HARUS persis
* sama dengan slug yang dipakai pas nulis data (lihat prisma/seed.ts,
* bagian archiveBlocks kalau udah ada).
*
* status:
* - "done"    sudah di-backup lengkap ke ArchiveBlock
* - "pending" belum disentuh sama sekali
*/
var ARCHIVE_PAGES = [
	{
		slug: "home",
		label: "Home",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/home",
		status: "done"
	},
	{
		slug: "profil-p3m",
		label: "Profil P3M",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/profil-p3m",
		status: "done"
	},
	{
		slug: "penelitian-internal",
		label: "Penelitian. Internal",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/penelitian/internal",
		status: "done"
	},
	{
		slug: "penelitian-eksternal",
		label: "Penelitian. Eksternal",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/penelitian/eksternal",
		status: "done"
	},
	{
		slug: "penelitian-unggulan",
		label: "Penelitian. Unggulan",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/penelitian/unggulan",
		status: "done"
	},
	{
		slug: "penelitian-unggulan-seleksi-proposal",
		label: "Penelitian. Unggulan. Seleksi Proposal",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/penelitian/unggulan/seleksi-proposal",
		status: "done"
	},
	{
		slug: "penelitian-unggulan-seleksi-administrasi",
		label: "Penelitian. Unggulan. Seleksi Administrasi",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/penelitian/unggulan/seleksi-administrasi",
		status: "done"
	},
	{
		slug: "penelitian-dokumen",
		label: "Penelitian. Dokumen",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/penelitian/dokumen",
		status: "done"
	},
	{
		slug: "pkm-internal",
		label: "PkM. Internal",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/pkm/internal",
		status: "done"
	},
	{
		slug: "pkm-eksternal",
		label: "PkM. Eksternal",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/pkm/ekternal",
		status: "done"
	},
	{
		slug: "pkm-unggulan",
		label: "PkM. Unggulan",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/pkm/unggulan",
		status: "done"
	},
	{
		slug: "pkm-dokumen",
		label: "PkM. Dokumen",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/pkm/dokumen",
		status: "done"
	},
	{
		slug: "pkm-rekognisi-luaran",
		label: "PkM. Rekognisi Luaran PkM",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/pkm/rekognisi-luaran-pkm",
		status: "done"
	},
	{
		slug: "monitoring",
		label: "Monev. Monitoring dan Evaluasi",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/monitoring",
		status: "done"
	},
	{
		slug: "monev-indikator",
		label: "Monev. Indikator Penilaian",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/monitoring/indikator-penilian-monev",
		status: "done"
	},
	{
		slug: "monev-2026",
		label: "Monev. Monev 2026",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/monitoring/monev-2026",
		status: "done"
	},
	{
		slug: "monev-bima",
		label: "Monev. Monev BIMA",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/monitoring/monev-bima",
		status: "done"
	},
	{
		slug: "semhas",
		label: "Seminar Hasil",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/semhas",
		status: "done"
	},
	{
		slug: "ki",
		label: "KI (Kekayaan Intelektual)",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/Kekayaan-intelektual",
		status: "done"
	},
	{
		slug: "panduan",
		label: "Panduan",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/panduan",
		status: "done"
	},
	{
		slug: "asesmen",
		label: "Asesmen Lapangan",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/TRPL",
		status: "done"
	},
	{
		slug: "informasi-pengumuman",
		label: "Informasi. Pengumuman",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/informasi/pengumuman",
		status: "done"
	},
	{
		slug: "informasi-luaran",
		label: "Informasi. Luaran",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/informasi/luaran",
		status: "done"
	},
	{
		slug: "informasi-laporan-keuangan",
		label: "Informasi. Laporan Keuangan",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/informasi/laporan-keuangan",
		status: "done"
	},
	{
		slug: "informasi-mitra-kerjasama",
		label: "Informasi. Mitra Kerjasama",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/informasi/mitra-kerjasama",
		status: "done"
	},
	{
		slug: "informasi-kegiatan",
		label: "Informasi. Kegiatan",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/informasi/kegiatan",
		status: "done"
	},
	{
		slug: "informasi-sinta",
		label: "Informasi. SINTA",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/informasi/sinta",
		status: "done"
	},
	{
		slug: "informasi-tkt",
		label: "Informasi. TKT",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/informasi/Tingkat-Kesiapterapan-Teknologi",
		status: "done"
	},
	{
		slug: "repository",
		label: "Repository",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/repository",
		status: "done"
	},
	{
		slug: "hubungi-kami",
		label: "Hubungi Kami",
		originalUrl: "https://sites.google.com/pnm.ac.id/p3m/hubungi-kami",
		status: "done"
	}
];
//#endregion
//#region resources/js/Pages/Admin/Editors/arsip/page.tsx
function groupPages() {
	const order = [];
	const map = /* @__PURE__ */ new Map();
	for (const p of ARCHIVE_PAGES) {
		const groupLabel = p.label.includes(" / ") ? p.label.split(" / ")[0] : p.label;
		if (!map.has(groupLabel)) {
			map.set(groupLabel, []);
			order.push(groupLabel);
		}
		map.get(groupLabel).push(p);
	}
	return order.map((label) => ({
		label,
		items: map.get(label)
	}));
}
function groupBlocksForRender(blocks) {
	const groups = [];
	for (const b of blocks) {
		const last = groups[groups.length - 1];
		if (b.blockType === "image") {
			if (last && last.kind === "images") last.images.push(b);
			else groups.push({
				kind: "images",
				key: b.id,
				images: [b]
			});
		} else groups.push({
			kind: "block",
			key: b.id,
			block: b
		});
	}
	return groups;
}
function StatusBadge({ status }) {
	return status === "done" ? /* @__PURE__ */ jsx("span", {
		className: "inline-block bg-[var(--color-leaf-100)] text-[var(--color-leaf-600)] text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 shrink-0",
		children: "Selesai"
	}) : /* @__PURE__ */ jsx("span", {
		className: "inline-block bg-[var(--color-whisper-white)] text-[var(--color-graphite)] text-[9px] font-bold uppercase tracking-wide px-1.5 py-0.5 shrink-0",
		children: "Belum"
	});
}
/** Panel konten, di-remount tiap ganti halaman lewat `key={activeSlug}` di parent
*  biar `loading` balik ke `true` otomatis dari initial state, tanpa perlu
*  setState sinkron di awal body effect (react-hooks/set-state-in-effect). */
function ArchiveBlockPanel({ activePage }) {
	const { showToast } = useToast();
	const [blocks, setBlocks] = useState(null);
	const [loading, setLoading] = useState(true);
	useEffect(() => {
		cmsFetch(`/api/admin/archive?page=${activePage.slug}`).then((r) => r.json()).then((d) => {
			setBlocks(Array.isArray(d) ? d : []);
			setLoading(false);
		}).catch(() => {
			showToast("Gagal memuat arsip.", "error");
			setLoading(false);
		});
	}, []);
	const renderGroups = useMemo(() => blocks ? groupBlocksForRender(blocks) : [], [blocks]);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex-1 min-w-0",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-between gap-3 mb-4 pb-3 border-b border-[var(--color-outline-gray)]",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-lg font-bold text-[var(--color-absolute-zero)]",
				children: activePage.label
			}), /* @__PURE__ */ jsx("a", {
				href: activePage.originalUrl,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "text-[12px] text-[var(--color-sunset-burst)] hover:underline shrink-0",
				children: "Lihat halaman asli ↗"
			})]
		}), loading ? /* @__PURE__ */ jsx("div", {
			className: "space-y-2",
			children: [
				1,
				2,
				3
			].map((i) => /* @__PURE__ */ jsx("div", { className: "h-10 bg-[var(--color-whisper-white)] animate-pulse" }, i))
		}) : activePage.status === "pending" ? /* @__PURE__ */ jsxs("div", {
			className: "border border-dashed border-[var(--color-outline-gray)] px-5 py-8 text-center",
			children: [/* @__PURE__ */ jsx("p", {
				className: "text-sm text-[var(--color-graphite)] mb-1",
				children: "Halaman ini belum di-backup."
			}), /* @__PURE__ */ jsxs("p", {
				className: "text-[12px] text-[var(--color-graphite)]",
				children: [
					"Cek langsung ke",
					" ",
					/* @__PURE__ */ jsx("a", {
						href: activePage.originalUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-[var(--color-sunset-burst)] hover:underline",
						children: "halaman asli-nya"
					}),
					" ",
					"sementara ini."
				]
			})]
		}) : blocks && blocks.length > 0 ? /* @__PURE__ */ jsx("div", {
			className: "space-y-2.5",
			children: renderGroups.map((g) => g.kind === "images" ? /* @__PURE__ */ jsx(ImageGallery, { images: g.images }, g.key) : /* @__PURE__ */ jsx(BlockView, { block: g.block }, g.key))
		}) : /* @__PURE__ */ jsx("div", {
			className: "border border-dashed border-[var(--color-outline-gray)] px-5 py-8 text-center text-sm text-[var(--color-graphite)]",
			children: "Belum ada data."
		})]
	});
}
function ArsipAdminPage() {
	const groups = useMemo(() => groupPages(), []);
	const [activeSlug, setActiveSlug] = useState(ARCHIVE_PAGES[0].slug);
	const activePage = ARCHIVE_PAGES.find((p) => p.slug === activeSlug);
	const doneCount = ARCHIVE_PAGES.filter((p) => p.status === "done").length;
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("h1", {
			className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-1",
			children: "Data Internal P3M-PNM"
		}),
		/* @__PURE__ */ jsxs("p", {
			className: "text-sm text-[var(--color-graphite)] mb-1 max-w-[640px]",
			children: [
				"Repositori data dan dokumen P3M PNM yang dihimpun dari situs sebelumnya (Google Sites). Halaman ini",
				" ",
				/* @__PURE__ */ jsx("strong", { children: "bersifat internal, dan tidak ditampilkan pada situs publik" }),
				". Oleh karenanya hanya digunakan sebagai arsip dan cadangan untuk mengantisipasi apabila situs lama sudah tidak dapat diakses."
			]
		}),
		/* @__PURE__ */ jsxs("p", {
			className: "text-[13px] text-[var(--color-graphite)] mb-6",
			children: [
				"Progres pengarsipan: ",
				/* @__PURE__ */ jsx("strong", {
					className: "text-[var(--color-absolute-zero)]",
					children: doneCount
				}),
				" dari",
				" ",
				ARCHIVE_PAGES.length,
				" halaman."
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "flex gap-6 items-start",
			children: [/* @__PURE__ */ jsx("aside", {
				className: "w-72 shrink-0 border border-[var(--color-outline-gray)] bg-white max-h-[75vh] overflow-y-auto overflow-x-hidden",
				children: groups.map((g) => /* @__PURE__ */ jsx("div", {
					className: "border-b border-[var(--color-outline-gray)] last:border-b-0",
					children: g.items.length === 1 ? /* @__PURE__ */ jsxs("button", {
						onClick: () => setActiveSlug(g.items[0].slug),
						className: `w-full flex items-start justify-between gap-2 text-left px-3 py-2.5 text-[13px] transition-colors ${activeSlug === g.items[0].slug ? "bg-[var(--color-navy-100)] text-[var(--color-absolute-zero)] font-semibold" : "text-[var(--color-graphite)] hover:bg-[var(--color-whisper-white)]"}`,
						children: [/* @__PURE__ */ jsx("span", {
							className: "min-w-0 break-words",
							children: g.label
						}), /* @__PURE__ */ jsx(StatusBadge, { status: g.items[0].status })]
					}) : /* @__PURE__ */ jsxs("div", { children: [
						/* @__PURE__ */ jsx("div", {
							className: "px-3 pt-2.5 pb-1 text-[11px] font-bold uppercase tracking-wide text-[var(--color-graphite)]",
							children: g.label
						}),
						g.items.map((p) => /* @__PURE__ */ jsxs("button", {
							onClick: () => setActiveSlug(p.slug),
							className: `w-full flex items-start justify-between gap-2 text-left pl-5 pr-3 py-2 text-[13px] transition-colors ${activeSlug === p.slug ? "bg-[var(--color-navy-100)] text-[var(--color-absolute-zero)] font-semibold" : "text-[var(--color-graphite)] hover:bg-[var(--color-whisper-white)]"}`,
							children: [/* @__PURE__ */ jsx("span", {
								className: "min-w-0 break-words",
								children: p.label.split(" / ")[1]
							}), /* @__PURE__ */ jsx(StatusBadge, { status: p.status })]
						}, p.slug)),
						/* @__PURE__ */ jsx("div", { className: "pb-1" })
					] })
				}, g.label))
			}), /* @__PURE__ */ jsx(ArchiveBlockPanel, { activePage }, activeSlug)]
		})
	] });
}
//#endregion
export { ArsipAdminPage as default };

//# sourceMappingURL=page-tJNHf3PT.js.map