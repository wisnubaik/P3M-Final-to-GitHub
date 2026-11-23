import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/lib/panduan-content.ts
var ACUAN_PROPOSAL = [
	{
		skema: "Penelitian",
		warna: "Oranye",
		kode: "Orange",
		font: "Hitam",
		hex: "#E58A1F"
	},
	{
		skema: "PkM",
		warna: "Hijau",
		kode: "HD",
		font: "Hitam",
		hex: "#3F8F4A"
	},
	{
		skema: "Penelitian Unggulan",
		warna: "Kuning Gelap",
		kode: "KK",
		font: "Hitam",
		hex: "#F0A32A"
	}
];
var ACUAN_LAPORAN = [
	{
		skema: "Penelitian",
		warna: "Kuning Gading",
		kode: "KM",
		font: "Hitam",
		hex: "#F2DFA0"
	},
	{
		skema: "PkM",
		warna: "Biru Donker",
		kode: "007",
		font: "Emas",
		hex: "#1E3A8C"
	},
	{
		skema: "Penelitian Unggulan",
		warna: "Kuning",
		kode: "033",
		font: "Hitam",
		hex: "#EFC02B"
	},
	{
		skema: "DRPM Penelitian",
		warna: "Biru Telur Asin",
		kode: "HM",
		font: "—",
		hex: "#A2BFA6"
	},
	{
		skema: "DRPM PkM",
		warna: "Putih",
		kode: "—",
		font: "—",
		hex: "#FFFFFF"
	}
];
/** Keterangan asli dari situs lama, ditampilkan sebagai catatan kaki. */
var ACUAN_CATATAN = "Kode acuan papan warna Foto Copy Prima, Jalan Serayu. Contoh warna di layar bisa sedikit berbeda dari cetakan; sebutkan kodenya saat memesan.";
//#endregion
//#region resources/js/components/ui/AcuanWarna.tsx
function Kartu({ a }) {
	return /* @__PURE__ */ jsxs("li", {
		className: "border border-[var(--color-outline-gray)] bg-white flex",
		children: [/* @__PURE__ */ jsx("span", {
			"aria-hidden": true,
			className: "w-14 shrink-0 border-r border-[var(--color-outline-gray)]",
			style: { backgroundColor: a.hex }
		}), /* @__PURE__ */ jsxs("span", {
			className: "px-4 py-3 min-w-0",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "block font-display font-bold text-[15px] text-[var(--color-absolute-zero)] leading-snug",
					children: a.skema
				}),
				/* @__PURE__ */ jsx("span", {
					className: "block text-[14px] text-[var(--color-graphite)] mt-0.5",
					children: a.warna
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "block text-[12px] text-[var(--color-graphite)] mt-1.5",
					children: [
						"Kode ",
						/* @__PURE__ */ jsx("b", {
							className: "text-[var(--color-absolute-zero)]",
							children: a.kode
						}),
						" · font",
						" ",
						a.font
					]
				})
			]
		})]
	});
}
/**
* Acuan warna sampul. Dipisah dua kolom karena aturannya memang berbeda
* antara proposal (tanpa laminasi) dan laporan (dengan laminasi), dan
* salah pilih berarti menjilid ulang.
*/
function AcuanWarnaSampul() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
		className: "grid md:grid-cols-2 gap-x-12 gap-y-8",
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
			className: "text-[13px] font-semibold tracking-wider  text-[var(--color-graphite)] pb-2 mb-4 border-b-2 border-[var(--color-absolute-zero)]",
			children: "Proposal · tanpa laminasi"
		}), /* @__PURE__ */ jsx("ul", {
			className: "flex flex-col gap-2.5",
			children: ACUAN_PROPOSAL.map((a) => /* @__PURE__ */ jsx(Kartu, { a }, a.skema))
		})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
			className: "text-[13px] font-semibold tracking-wider  text-[var(--color-graphite)] pb-2 mb-4 border-b-2 border-[var(--color-absolute-zero)]",
			children: "Laporan · dengan laminasi"
		}), /* @__PURE__ */ jsx("ul", {
			className: "flex flex-col gap-2.5",
			children: ACUAN_LAPORAN.map((a) => /* @__PURE__ */ jsx(Kartu, { a }, a.skema))
		})] })]
	}), /* @__PURE__ */ jsx("p", {
		className: "text-[13px] text-[var(--color-graphite)] mt-6",
		children: ACUAN_CATATAN
	})] });
}
//#endregion
//#region resources/js/Pages/Public/panduan.tsx
function Page({ sections }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Layanan" }, { label: "Panduan" }],
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Panduan &",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "acuan"
				}),
				" ",
				"pelaksanaan."
			] }),
			lead: "Buku panduan penelitian dan pengabdian, rencana strategis P3M, panduan pelaporan keuangan dan monev, serta acuan teknis penyusunan dokumen."
		}),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight",
					children: "Acuan Warna Sampul"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-[15px] md:text-base text-[var(--color-graphite)] mt-2 mb-9 max-w-[68ch] leading-relaxed",
					children: "Warna sampul berbeda antara proposal dan laporan, dan berbeda lagi untuk tiap skema. Pastikan kode warnanya sesuai sebelum menjilid."
				}),
				/* @__PURE__ */ jsx(AcuanWarnaSampul, {})
			]
		}),
		/* @__PURE__ */ jsxs(Section, { children: [/* @__PURE__ */ jsx("h2", {
			className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
			children: "Dokumen Panduan"
		}), /* @__PURE__ */ jsx(MonevBerkas, { sections })] })
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=panduan-B1Y8AMD2.js.map