import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Public/riset-grup.tsx
function Page({ researchGroups: groups }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		crumbs: [{ label: "Riset Grup" }],
		title: /* @__PURE__ */ jsxs(Fragment, { children: [
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "Riset grup"
			}),
			" ",
			"Politeknik Negeri Madiun."
		] }),
		lead: "Kelompok riset di lingkungan Politeknik Negeri Madiun. fokus kajian, ketua, dan roadmap penelitian masing-masing."
	}), /* @__PURE__ */ jsx(Section, { children: /* @__PURE__ */ jsx("div", {
		className: "overflow-x-auto border border-[var(--color-outline-gray)] rounded-2xl bg-white",
		children: /* @__PURE__ */ jsxs("table", {
			className: "w-full min-w-[720px] text-left border-collapse",
			children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
				className: "bg-[var(--color-whisper-white)] border-b border-[var(--color-outline-gray)]",
				children: [
					/* @__PURE__ */ jsx("th", {
						className: "px-5 py-4 font-display text-[13px] font-bold  tracking-wider text-[var(--color-graphite)]",
						children: "Nama Riset Grup"
					}),
					/* @__PURE__ */ jsx("th", {
						className: "px-5 py-4 font-display text-[13px] font-bold  tracking-wider text-[var(--color-graphite)]",
						children: "Ketua"
					}),
					/* @__PURE__ */ jsx("th", {
						className: "px-5 py-4 font-display text-[13px] font-bold  tracking-wider text-[var(--color-graphite)]",
						children: "Fokus Riset"
					}),
					/* @__PURE__ */ jsx("th", {
						className: "px-5 py-4 font-display text-[13px] font-bold  tracking-wider text-[var(--color-graphite)]",
						children: "Anggota"
					}),
					/* @__PURE__ */ jsx("th", {
						className: "px-5 py-4 font-display text-[13px] font-bold  tracking-wider text-[var(--color-graphite)]",
						children: "Roadmap"
					})
				]
			}) }), /* @__PURE__ */ jsx("tbody", { children: groups.map((rg) => /* @__PURE__ */ jsxs("tr", {
				className: "border-b border-[var(--color-outline-gray)] last:border-0 hover:bg-[var(--color-whisper-white)] transition-colors align-top",
				children: [
					/* @__PURE__ */ jsxs("td", {
						className: "px-5 py-4",
						children: [/* @__PURE__ */ jsx("div", {
							className: "font-display font-bold text-[15px] text-[var(--color-absolute-zero)]",
							children: rg.nama
						}), /* @__PURE__ */ jsx("div", {
							className: "text-[13px] text-[var(--color-graphite)] mt-1 max-w-[320px]",
							children: rg.deskripsi
						})]
					}),
					/* @__PURE__ */ jsx("td", {
						className: "px-5 py-4 text-[14px] text-[var(--color-absolute-zero)] whitespace-nowrap",
						children: rg.ketua
					}),
					/* @__PURE__ */ jsx("td", {
						className: "px-5 py-4 text-[14px] text-[var(--color-graphite)] max-w-[240px]",
						children: rg.fokus
					}),
					/* @__PURE__ */ jsx("td", {
						className: "px-5 py-4 text-[14px] text-[var(--color-graphite)] whitespace-nowrap",
						children: rg.anggota ? `${rg.anggota} orang` : "—"
					}),
					/* @__PURE__ */ jsx("td", {
						className: "px-5 py-4 text-[14px] whitespace-nowrap",
						children: rg.roadmapHref ? /* @__PURE__ */ jsx("a", {
							href: rg.roadmapHref,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "text-[var(--color-cosmic-candy)] font-medium hover:underline",
							children: "Lihat roadmap →"
						}) : /* @__PURE__ */ jsx("span", {
							className: "text-[var(--color-graphite)]",
							children: "Belum tersedia"
						})
					})
				]
			}, rg.slug)) })]
		})
	}) })] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=riset-grup-DSRLP7us.js.map