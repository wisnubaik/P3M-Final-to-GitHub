import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Public/laporan-keuangan.tsx
function Page({ sections }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Informasi" }, { label: "Laporan Keuangan" }],
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Format & petunjuk",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "pelaporan"
				}),
				" ",
				"keuangan."
			] }),
			lead: "Format laporan realisasi belanja, surat pernyataan tanggung jawab belanja, petunjuk penyusunan LPj, dan rumus perhitungan pajak untuk pelaksana penelitian dan pengabdian."
		}),
		/* @__PURE__ */ jsx(Section, {
			variant: "soft",
			className: "!pb-10 md:!pb-12",
			children: /* @__PURE__ */ jsxs("div", {
				className: "border-l-2 border-[var(--color-cosmic-candy)] pl-5 md:pl-6 max-w-[72ch]",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-display text-[21px] md:text-[24px] font-bold tracking-[-0.025em] text-[var(--color-absolute-zero)] leading-snug",
					children: "Pengumpulan laporan pertanggungjawaban"
				}), /* @__PURE__ */ jsxs("p", {
					className: "text-[15px] text-[var(--color-graphite)] mt-2.5 leading-relaxed",
					children: [
						"Berkas LPj diunggah ke folder yang alamatnya disampaikan melalui surat edaran kepada masing-masing pelaksana, bukan melalui halaman ini. Folder tersebut memuat laporan keuangan seluruh pelaksana, sehingga aksesnya dibatasi. Batas waktu pengumpulan diumumkan di halaman",
						" ",
						/* @__PURE__ */ jsx("a", {
							href: "/informasi/pengumuman",
							className: "font-medium text-[var(--color-absolute-zero)] underline underline-offset-4 hover:text-[var(--color-cosmic-candy)] transition-colors",
							children: "Pengumuman"
						}),
						"."
					]
				})]
			})
		}),
		/* @__PURE__ */ jsxs(Section, {
			className: "!pt-0",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
				children: "Berkas Panduan"
			}), /* @__PURE__ */ jsx(MonevBerkas, { sections })]
		})
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=laporan-keuangan-DdPve1cv.js.map