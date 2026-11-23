import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Public/repository.tsx
function Page({ sections }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Repository" }],
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Pustaka",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "dokumen"
				}),
				" ",
				"& karya P3M."
			] }),
			lead: "Aplikasi Repository P3M untuk menelusuri karya ilmiah sivitas Politeknik Negeri Madiun, beserta pustaka dokumen penelitian dan pengabdian."
		}),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-8",
				children: "Aplikasi Repository P3M"
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid sm:grid-cols-2 gap-3",
				children: [/* @__PURE__ */ jsxs("a", {
					href: "https://repository-p3m.pnm.ac.id/",
					target: "_blank",
					rel: "noopener noreferrer",
					className: "group border border-[var(--color-outline-gray)] bg-white p-6 hover:border-[var(--color-absolute-zero)] transition-colors",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--color-absolute-zero)] leading-snug block",
							children: "Masuk ke Repository P3M"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "text-[14px] text-[var(--color-graphite)] mt-1.5 block",
							children: "Telusuri dan unggah karya ilmiah sivitas Politeknik Negeri Madiun"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "text-[13px] font-medium text-[var(--color-cosmic-candy)] mt-4 inline-block",
							children: "Buka aplikasi →"
						})
					]
				}), /* @__PURE__ */ jsxs("a", {
					href: "https://drive.google.com/file/d/1DafChuuXqInQUMUVUg8dZW5-rzcorqW1/view",
					target: "_blank",
					rel: "noopener noreferrer",
					className: "group border border-[var(--color-outline-gray)] bg-white p-6 hover:border-[var(--color-absolute-zero)] transition-colors",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--color-absolute-zero)] leading-snug block",
							children: "Buku Panduan Repository P3M"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "text-[14px] text-[var(--color-graphite)] mt-1.5 block",
							children: "Petunjuk penggunaan aplikasi, dari pendaftaran akun sampai unggah karya"
						}),
						/* @__PURE__ */ jsx("span", {
							className: "text-[13px] font-medium text-[var(--color-cosmic-candy)] mt-4 inline-block",
							children: "Buka panduan →"
						})
					]
				})]
			})]
		}),
		/* @__PURE__ */ jsxs(Section, { children: [/* @__PURE__ */ jsx("h2", {
			className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
			children: "Pustaka Dokumen"
		}), /* @__PURE__ */ jsx(MonevBerkas, { sections })] })
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=repository-D2OFwIqs.js.map