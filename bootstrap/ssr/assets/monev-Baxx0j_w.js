import { t as formatRentang } from "./format-tanggal-DhCED5FK.js";
import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { n as MONEV_BAGIAN, t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { t as JadwalTabel } from "./JadwalTabel-D8XCYsGo.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Public/monev.tsx
function Page({ sections: semua, schedule: jadwal, period: pMonev }) {
	const terpakai = /* @__PURE__ */ new Set();
	const bagian = MONEV_BAGIAN.map((b) => {
		const sections = semua.map((sec) => ({
			...sec,
			items: sec.items.filter((it) => it.cat ? it.cat === b.judul : b.grup.includes(sec.title))
		})).filter((sec) => sec.items.length > 0);
		sections.forEach((sec) => sec.items.forEach((it) => {
			if (it.id) terpakai.add(it.id);
		}));
		return {
			...b,
			sections
		};
	});
	const sisa = semua.map((sec) => ({
		...sec,
		items: sec.items.filter((it) => !it.id || !terpakai.has(it.id))
	})).filter((sec) => sec.items.length);
	if (sisa.length) bagian[bagian.length - 1].sections.push(...sisa);
	const isi = (id) => bagian.find((b) => b.id === id)?.sections ?? [];
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Layanan" }, { label: "Monev" }],
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Pantau progres",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "Monev"
				}),
				" ",
				"penelitian & PkM."
			] })
		}),
		/* @__PURE__ */ jsx("div", {
			className: "border-b border-[var(--color-outline-gray)] bg-white sticky top-0 z-30",
			children: /* @__PURE__ */ jsx("nav", {
				"aria-label": "Bagian halaman Monev",
				className: "max-w-[1280px] mx-auto px-5 md:px-14 flex gap-7 overflow-x-auto",
				children: MONEV_BAGIAN.map((b) => /* @__PURE__ */ jsx("a", {
					href: `#${b.id}`,
					className: "py-4 text-[14px] font-medium whitespace-nowrap text-[var(--color-graphite)] hover:text-[var(--color-absolute-zero)] border-b-2 border-transparent hover:border-[var(--color-absolute-zero)] transition-colors",
					children: b.judul
				}, b.id))
			})
		}),
		/* @__PURE__ */ jsxs(Section, {
			id: "indikator-penilaian",
			className: "scroll-mt-16",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-8",
				children: "Indikator Penilaian"
			}), /* @__PURE__ */ jsx(MonevBerkas, { sections: isi("indikator-penilaian") })]
		}),
		/* @__PURE__ */ jsxs(Section, {
			id: "monev-2026",
			variant: "soft",
			className: "scroll-mt-16",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight",
					children: pMonev?.judul ?? "Monev 2026"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-[15px] md:text-base text-[var(--color-graphite)] mt-2 mb-9 max-w-[68ch] leading-relaxed",
					children: pMonev?.keterangan ?? ""
				}),
				pMonev && /* @__PURE__ */ jsxs("p", {
					className: "text-[14px] text-[var(--color-graphite)] -mt-6 mb-9",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-semibold text-[var(--color-absolute-zero)]",
						children: formatRentang(pMonev.tanggalMulai, pMonev.tanggalSelesai)
					}), pMonev.tempat && ` \u00b7 ${pMonev.tempat}`]
				}),
				/* @__PURE__ */ jsx(JadwalTabel, { data: jadwal }),
				/* @__PURE__ */ jsx("div", {
					className: "mt-14",
					children: /* @__PURE__ */ jsx(MonevBerkas, { sections: isi("monev-2026") })
				})
			]
		}),
		/* @__PURE__ */ jsxs(Section, {
			id: "monitoring-dan-evaluasi",
			variant: "soft",
			className: "scroll-mt-16",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
				children: "Monitoring dan Evaluasi"
			}), /* @__PURE__ */ jsx(MonevBerkas, { sections: isi("monitoring-dan-evaluasi") })]
		})
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=monev-Baxx0j_w.js.map