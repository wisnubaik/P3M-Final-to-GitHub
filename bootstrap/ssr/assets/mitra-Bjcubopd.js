import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Public/mitra.tsx
function Page({ sections }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Informasi" }, { label: "Mitra Kerja Sama" }],
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Suara",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "mitra"
				}),
				" ",
				"kerja sama."
			] }),
			lead: "Kuesioner kepuasan mitra, dokumen kerja sama, dan format berita acara serah terima alat hasil penelitian dan pengabdian."
		}),
		/* @__PURE__ */ jsx(Section, {
			variant: "soft",
			className: "!pb-10 md:!pb-12",
			children: /* @__PURE__ */ jsxs("div", {
				className: "border-l-2 border-[var(--color-cosmic-candy)] pl-5 md:pl-6 max-w-[72ch]",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-display text-[21px] md:text-[24px] font-bold tracking-[-0.025em] text-[var(--color-absolute-zero)] leading-snug",
					children: "Untuk mitra Politeknik Negeri Madiun"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-[15px] text-[var(--color-graphite)] mt-2.5 leading-relaxed",
					children: "Kuesioner di bawah diisi oleh mitra untuk menilai kepuasan atas kerja sama yang telah berjalan. Penilaian menggunakan skala empat tingkat, dari Sangat Puas hingga Tidak Puas. Hasilnya dipakai P3M sebagai bahan perbaikan layanan dan tidak dipublikasikan."
				})]
			})
		}),
		/* @__PURE__ */ jsxs(Section, {
			className: "!pt-0",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
				children: "Kuesioner dan Dokumen"
			}), /* @__PURE__ */ jsx(MonevBerkas, { sections })]
		})
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=mitra-Bjcubopd.js.map