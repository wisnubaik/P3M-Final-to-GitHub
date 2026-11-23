import { t as AdminLayout } from "./AdminLayout-nMtRgeG_.js";
import { t as cn } from "./cn-S1miKZq8.js";
import { Link } from "@inertiajs/react";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/components/admin/MissingLinksPanel.tsx
var KIND_COLORS = {
	pdf: "bg-[var(--color-rose-600)] text-white",
	docx: "bg-[var(--color-cosmic-candy)] text-white",
	xlsx: "bg-[var(--color-teal-600)] text-white",
	pptx: "bg-[var(--color-gold-600)] text-white",
	link: "bg-[var(--color-absolute-zero)] text-white"
};
var PREVIEW_COUNT = 5;
/**
* Halaman admin yang mengelola setiap section dokumen. Harus sama dengan
* listPath di halaman admin dokumen-informasi, dokumen-layanan, dan
* dokumen-repository. Sebelumnya semua
* baris menaut ke /admin/dokumen yang tidak ada (404).
*/
var DOC_SECTION_PAGE = {
	luaran: "/admin/dokumen-informasi",
	"laporan-keuangan": "/admin/dokumen-informasi",
	mitra: "/admin/dokumen-informasi",
	kegiatan: "/admin/dokumen-informasi",
	sinta: "/admin/dokumen-informasi",
	tkt: "/admin/dokumen-informasi",
	monev: "/admin/dokumen-layanan",
	semhas: "/admin/dokumen-layanan",
	ki: "/admin/dokumen-layanan",
	panduan: "/admin/dokumen-layanan",
	asesmen: "/admin/dokumen-layanan",
	repository: "/admin/dokumen-repository"
};
function docEditHref(section, id) {
	return `${DOC_SECTION_PAGE[section] ?? "/admin/dokumen-informasi"}?edit=${encodeURIComponent(id)}`;
}
function Row({ kind, title, subtitle, editHref }) {
	return /* @__PURE__ */ jsxs(Link, {
		href: editHref,
		className: "group flex items-center gap-3 bg-white border border-[var(--color-outline-gray)] px-3 py-2.5 hover:border-[var(--color-absolute-zero)] transition-colors",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: cn("shrink-0 w-7 h-7 grid place-items-center font-mono text-[9px] font-bold tracking-wider", KIND_COLORS[kind] ?? KIND_COLORS.link),
				children: kind.slice(0, 3).toUpperCase()
			}),
			/* @__PURE__ */ jsxs("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ jsx("span", {
					className: "block text-[13px] font-medium text-[var(--color-absolute-zero)] leading-snug truncate",
					children: title
				}), /* @__PURE__ */ jsx("span", {
					className: "block text-[11px] text-[var(--color-graphite)] truncate",
					children: subtitle
				})]
			}),
			/* @__PURE__ */ jsx("span", {
				className: "shrink-0 text-[11px] font-medium text-[var(--color-graphite)] group-hover:text-[var(--color-cosmic-candy)] transition-colors",
				children: "Edit →"
			})
		]
	});
}
function Group({ title, count, children }) {
	const [expanded, setExpanded] = useState(false);
	const items = children;
	const list = Array.isArray(items) ? items : [items];
	const visible = expanded ? list : list.slice(0, PREVIEW_COUNT);
	const hiddenCount = list.length - visible.length;
	return /* @__PURE__ */ jsxs("div", {
		className: "mb-3 last:mb-0",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "text-[12px] font-semibold text-[var(--color-absolute-zero)] mb-1.5",
				children: [
					title,
					" (",
					count,
					")"
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "grid gap-1.5 sm:grid-cols-2",
				children: visible
			}),
			hiddenCount > 0 && /* @__PURE__ */ jsxs("button", {
				onClick: () => setExpanded(true),
				className: "mt-1.5 text-[12px] font-medium text-[var(--color-graphite)] hover:text-[var(--color-absolute-zero)] underline",
				children: [
					"Tampilkan ",
					hiddenCount,
					" lainnya"
				]
			})
		]
	});
}
function MissingLinksPanel({ docs, announcements }) {
	const total = docs.length + announcements.length;
	if (total === 0) return null;
	return /* @__PURE__ */ jsxs("div", {
		className: "mb-6 bg-[var(--color-gold-100)] border border-[var(--color-gold-500)]/30 p-4",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-start gap-2 mb-3 text-[13px] text-[var(--color-absolute-zero)]",
				children: [/* @__PURE__ */ jsx("span", {
					"aria-hidden": true,
					children: "⚠️"
				}), /* @__PURE__ */ jsxs("span", { children: [
					"Terdapat ",
					/* @__PURE__ */ jsx("b", { children: total }),
					" entri Dokumen/Pengumuman yang belum memiliki tautan file. Akibatnya, ketika diklik oleh pengunjung, entri tersebut tidak mengarah ke halaman atau dokumen apa pun."
				] })]
			}),
			docs.length > 0 && /* @__PURE__ */ jsx(Group, {
				title: "Dokumen",
				count: docs.length,
				children: docs.map((d) => /* @__PURE__ */ jsx(Row, {
					kind: d.kind,
					title: d.name,
					subtitle: d.section,
					editHref: docEditHref(d.section, d.id)
				}, d.id))
			}),
			announcements.length > 0 && /* @__PURE__ */ jsx(Group, {
				title: "Pengumuman",
				count: announcements.length,
				children: announcements.map((a) => /* @__PURE__ */ jsx(Row, {
					kind: a.kind,
					title: a.title,
					subtitle: `#${a.num}`,
					editHref: `/admin/pengumuman?edit=${a.id}`
				}, a.id))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex gap-4 mt-3 pt-3 border-t border-[var(--color-gold-500)]/30",
				children: [docs.length > 0 && /* @__PURE__ */ jsx(Link, {
					href: "/admin/dokumen-layanan",
					className: "text-[12px] font-semibold text-[var(--color-absolute-zero)] hover:text-[var(--color-cosmic-candy)]",
					children: "Lengkapi Dokumen →"
				}), announcements.length > 0 && /* @__PURE__ */ jsx(Link, {
					href: "/admin/pengumuman",
					className: "text-[12px] font-semibold text-[var(--color-absolute-zero)] hover:text-[var(--color-cosmic-candy)]",
					children: "Lengkapi Pengumuman →"
				})]
			})
		]
	});
}
//#endregion
//#region resources/js/Pages/Admin/Dashboard.tsx
var CARD_META = [
	{
		href: "/admin/pengumuman",
		label: "Pengumuman",
		desc: "Daftar pengumuman di /informasi/pengumuman"
	},
	{
		href: "/admin/tautan-pengusulan",
		label: "Tautan Pengusulan",
		desc: "Link formulir usulan proposal di beranda (per periode)"
	},
	{
		href: "/admin/riset-grup",
		label: "Riset Grup",
		desc: "Tabel kelompok riset di /riset-grup"
	},
	{
		href: "/admin/dokumen-layanan",
		label: "Kelola Dokumen Layanan",
		desc: "Dokumen untuk Monev, Semhas, KI, Panduan, dan Asesmen"
	},
	{
		href: "/admin/dokumen-informasi",
		label: "Kelola Dokumen Informasi",
		desc: "Dokumen untuk menu Dokumen dan sub-menu Informasi"
	},
	{
		href: "/admin/pemenang",
		label: "Pemenang Hibah",
		desc: "Daftar pemenang BIMA & Hiliriset di beranda"
	},
	{
		href: "/admin/tim",
		label: "Tim P3M",
		desc: "Anggota tim di halaman Hubungi Kami"
	}
];
function Page({ counts, missingDocs, missingAnnouncements }) {
	const CARDS = CARD_META.map((c, i) => ({
		...c,
		count: counts[i]
	}));
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("h1", {
			className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-1",
			children: "Ringkasan"
		}),
		/* @__PURE__ */ jsx("p", {
			className: "text-sm text-[var(--color-graphite)] mb-6",
			children: "Pilih jenis konten yang mau diedit."
		}),
		/* @__PURE__ */ jsx(MissingLinksPanel, {
			docs: missingDocs,
			announcements: missingAnnouncements
		}),
		/* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
			children: CARDS.map((c) => /* @__PURE__ */ jsxs(Link, {
				href: c.href,
				className: "block bg-white border border-[var(--color-outline-gray)] p-5 hover:border-[var(--color-absolute-zero)] transition-colors",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-baseline justify-between mb-1",
					children: [/* @__PURE__ */ jsx("div", {
						className: "font-semibold text-[var(--color-absolute-zero)]",
						children: c.label
					}), /* @__PURE__ */ jsx("div", {
						className: "font-display text-2xl font-bold text-[var(--color-cosmic-candy)]",
						children: c.count
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "text-[13px] text-[var(--color-graphite)]",
					children: c.desc
				})]
			}, c.href))
		})
	] });
}
function Dashboard(props) {
	return /* @__PURE__ */ jsx(AdminLayout, { children: /* @__PURE__ */ jsx(Page, { ...props }) });
}
//#endregion
export { Dashboard as default };

//# sourceMappingURL=Dashboard-37GsXMw6.js.map