import { t as cn } from "./cn-S1miKZq8.js";
import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "framer-motion";
//#region resources/js/components/ui/Toolbar.tsx
function Toolbar({ searchValue, onSearchChange, chips, activeChip, onChipChange }) {
	return /* @__PURE__ */ jsxs(motion.div, {
		initial: {
			opacity: 0,
			y: 16
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: {
			type: "spring",
			stiffness: 100,
			damping: 20
		},
		className: "bg-white border border-[var(--color-outline-gray)] rounded-none p-4 flex gap-3 items-center flex-wrap mb-8",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "relative flex-1 min-w-[240px]",
			children: [/* @__PURE__ */ jsx(Search, {
				size: 16,
				className: "absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-graphite)] pointer-events-none"
			}), /* @__PURE__ */ jsx("input", {
				type: "search",
				"aria-label": "Cari dokumen, tahun, atau judul",
				placeholder: "Cari dokumen, tahun, atau judul...",
				value: searchValue,
				onChange: (e) => onSearchChange(e.target.value),
				className: "w-full pl-11 pr-4 py-3 rounded-none border border-[var(--color-outline-gray)] bg-[var(--color-whisper-white)] text-sm tracking-[-0.35px] focus:outline-none focus:border-[var(--color-absolute-zero)] focus:bg-white transition-colors"
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "flex gap-2 flex-wrap",
			children: chips.map((chip) => {
				const active = activeChip === chip.id;
				return /* @__PURE__ */ jsx(motion.button, {
					whileTap: { scale: .94 },
					onClick: () => onChipChange(chip.id),
					className: cn("px-2.5 py-0.5 rounded-full border tabular-nums text-[11px] font-semibold  tracking-[0.02em] transition-colors", active ? "bg-[var(--color-blackhole)] text-white border-[var(--color-blackhole)]" : "bg-[var(--color-whisper-white)] text-[var(--color-absolute-zero)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"),
					children: chip.label
				}, chip.id);
			})
		})]
	});
}
//#endregion
//#region resources/js/components/ui/PengumumanList.tsx
function PengumumanList({ items }) {
	const [search, setSearch] = useState("");
	const [chip, setChip] = useState("all");
	/** Chip dibangun dari badge yang benar-benar ada, jadi tidak ada
	*  penyaring yang menghasilkan nol hasil. */
	const chips = useMemo(() => {
		return [{
			id: "all",
			label: "Semua"
		}, ...Array.from(new Set(items.map((i) => i.badge))).sort((a, c) => a.localeCompare(c)).map((x) => ({
			id: x,
			label: x
		}))];
	}, [items]);
	const filtered = useMemo(() => {
		const q = search.toLowerCase().trim();
		return items.filter((i) => (chip === "all" || i.badge === chip) && (!q || i.title.toLowerCase().includes(q) || i.num.includes(q) || i.badge.toLowerCase().includes(q)));
	}, [
		items,
		search,
		chip
	]);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(Toolbar, {
		searchValue: search,
		onSearchChange: setSearch,
		chips,
		activeChip: chip,
		onChipChange: setChip
	}), filtered.length === 0 ? /* @__PURE__ */ jsxs(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		className: "text-center py-20",
		children: [/* @__PURE__ */ jsx("div", {
			className: "font-display text-3xl font-bold text-[var(--color-absolute-zero)] tracking-[-0.025em] mb-2",
			children: "Tidak ada hasil"
		}), /* @__PURE__ */ jsx("div", {
			className: "text-[var(--color-graphite)]",
			children: "Coba kata kunci yang berbeda."
		})]
	}) : /* @__PURE__ */ jsx("div", {
		className: "grid gap-3",
		children: filtered.map((item, i) => /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs(motion.a, {
			href: item.href ?? "#",
			target: item.href ? "_blank" : void 0,
			rel: item.href ? "noopener noreferrer" : void 0,
			whileHover: { y: -2 },
			transition: {
				type: "spring",
				stiffness: 300,
				damping: 20
			},
			className: "group bg-white border border-[var(--color-outline-gray)] rounded-none p-4 grid grid-cols-[auto_1fr_auto] gap-5 items-center hover:border-[var(--color-absolute-zero)] transition-colors cursor-pointer",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: cn("tabular-nums text-[11px] font-bold px-2.5 py-0.5 rounded-full min-w-16 text-center tabular-nums", item.urgent ? "bg-[var(--color-cosmic-candy)] text-white" : "bg-[var(--color-blackhole)] text-white"),
					children: item.num
				}),
				/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
					className: "text-base font-semibold text-[var(--color-absolute-zero)] tracking-[-0.4px] leading-snug mb-1",
					children: item.title
				}), /* @__PURE__ */ jsxs("div", {
					className: "tabular-nums text-[10px] text-[var(--color-graphite)] flex items-center gap-3",
					children: [
						/* @__PURE__ */ jsx("span", { children: item.badge }),
						/* @__PURE__ */ jsx("span", { children: "·" }),
						/* @__PURE__ */ jsx("span", { children: item.kind.toUpperCase() }),
						item.tahun && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": true,
							children: "·"
						}), /* @__PURE__ */ jsx("span", { children: item.tahun })] })
					]
				})] }),
				/* @__PURE__ */ jsx("span", {
					className: "bg-black text-white text-sm font-semibold px-4 py-3 rounded-none inline-flex gap-1.5 items-center group-hover:bg-[var(--color-cosmic-candy)] transition-colors",
					children: "Buka"
				})
			]
		}) }, item.num + i))
	})] });
}
//#endregion
//#region resources/js/Pages/Public/pengumuman.tsx
function Page({ announcements }) {
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(PageHero, {
		crumbs: [{ label: "Informasi" }, { label: "Pengumuman" }],
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Semua",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "pengumuman"
			}),
			" ",
			"P3M."
		] }),
		lead: "Riwayat pengumuman resmi P3M PNM, bernomor surat dan disertai dokumen pendukungnya."
	}), /* @__PURE__ */ jsx(Section, { children: /* @__PURE__ */ jsx(PengumumanList, { items: announcements }) })] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=pengumuman-B68u82bF.js.map