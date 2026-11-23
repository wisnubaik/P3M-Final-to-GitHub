import { n as formatTanggal } from "./format-tanggal-DhCED5FK.js";
import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Public/asesmen.tsx
function Page({ sections, asesmen }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Layanan" }, { label: "Asesmen" }],
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Berkas pendukung",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "asesmen"
				}),
				" ",
				"lapangan."
			] }),
			lead: "Dokumen yang dihimpun P3M sebagai bukti pendukung asesmen lapangan akreditasi program studi."
		}),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			className: "!pb-10 md:!pb-12",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight",
					children: "Asesmen Lapangan"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-[15px] md:text-base text-[var(--color-graphite)] mt-3 max-w-[70ch] leading-relaxed",
					children: "Berkas di halaman ini dikumpulkan untuk kebutuhan asesmen lapangan akreditasi program studi. Isinya mencakup laporan penilaian review proposal, laporan penggunaan dana penelitian dan pengabdian, serta laporan pelaksanaan seminar hasil pada periode yang dinilai."
				}),
				asesmen.length > 0 && /* @__PURE__ */ jsx("ul", {
					className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-10",
					children: asesmen.map((a) => /* @__PURE__ */ jsxs("li", {
						className: "bg-[var(--color-absolute-zero)] text-white p-6",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-[12px] font-semibold tracking-wider  text-[var(--color-silver-mist)]",
								children: "Program studi"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "font-display text-[18px] font-bold leading-snug tracking-[-0.02em] mt-1",
								children: a.prodi
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-[12px] font-semibold tracking-wider  text-[var(--color-silver-mist)] mt-5 pt-5 border-t border-white/20",
								children: "Tanggal asesmen"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-[15px] font-medium mt-1",
								children: formatTanggal(a.tanggal)
							})
						]
					}, a.prodi + a.tanggal))
				})
			]
		}),
		/* @__PURE__ */ jsxs(Section, {
			className: "!pt-0",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[26px] md:text-[30px] font-bold tracking-[-0.03em] text-[var(--color-absolute-zero)] leading-tight mb-9",
				children: "Dokumen Pendukung"
			}), /* @__PURE__ */ jsx(MonevBerkas, { sections })]
		})
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=asesmen-BWTqhtQ6.js.map