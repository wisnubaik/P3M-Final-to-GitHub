import { t as formatRentang } from "./format-tanggal-DhCED5FK.js";
import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { r as SEMHAS_BAGIAN, t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { t as JadwalTabel } from "./JadwalTabel-D8XCYsGo.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Public/semhas.tsx
function Page({ sections, schedule: jadwal, period: periode }) {
	const judul = periode?.judul ?? "Seminar Hasil";
	const waktu = periode ? formatRentang(periode.tanggalMulai, periode.tanggalSelesai) : "";
	const tempat = periode?.tempat ?? null;
	const perBagian = (nama, termasukKosong = false) => sections.map((sec) => ({
		...sec,
		items: sec.items.filter((it) => termasukKosong ? !it.cat || it.cat === nama : it.cat === nama)
	})).filter((sec) => sec.items.length > 0);
	const berkasJadwal = perBagian(SEMHAS_BAGIAN[0].judul);
	const berkasDokumen = perBagian(SEMHAS_BAGIAN[1].judul, true);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Layanan" }, { label: "Semhas" }],
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Seminar hasil",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "penelitian"
				}),
				" ",
				"& PkM."
			] }),
			lead: "Forum diseminasi hasil penelitian dan pengabdian dosen yang diselenggarakan oleh P3M."
		}),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight",
					children: judul
				}),
				/* @__PURE__ */ jsxs("dl", {
					className: "mt-4 mb-9 flex flex-col sm:flex-row gap-x-14 gap-y-3",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-[12px] font-semibold tracking-wider  text-[var(--color-graphite)]",
						children: "Waktu"
					}), /* @__PURE__ */ jsx("dd", {
						className: "text-[15px] md:text-base text-[var(--color-absolute-zero)] font-medium mt-0.5",
						children: waktu
					})] }), tempat && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
						className: "text-[12px] font-semibold tracking-wider  text-[var(--color-graphite)]",
						children: "Tempat"
					}), /* @__PURE__ */ jsx("dd", {
						className: "text-[15px] md:text-base text-[var(--color-absolute-zero)] font-medium mt-0.5 max-w-[46ch]",
						children: tempat
					})] })]
				}),
				/* @__PURE__ */ jsx(JadwalTabel, { data: jadwal }),
				berkasJadwal.length > 0 && /* @__PURE__ */ jsx("div", {
					className: "mt-14",
					children: /* @__PURE__ */ jsx(MonevBerkas, { sections: berkasJadwal })
				})
			]
		}),
		/* @__PURE__ */ jsxs(Section, { children: [/* @__PURE__ */ jsx("h2", {
			className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
			children: SEMHAS_BAGIAN[1].judul
		}), /* @__PURE__ */ jsx(MonevBerkas, { sections: berkasDokumen })] })
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=semhas-D07OBlly.js.map