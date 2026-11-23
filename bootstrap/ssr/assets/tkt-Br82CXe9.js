import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/lib/tkt-content.ts
var TKT_TINGKAT = [
	{
		tingkat: 1,
		judul: "Prinsip dasar telah diketahui dan dilaporkan"
	},
	{
		tingkat: 2,
		judul: "Formulasi konsep dan/atau aplikasi formulasi"
	},
	{
		tingkat: 3,
		judul: "Pembuatan konsep fungsi dan/atau karakteristik penting secara analitis dan eksperimental"
	},
	{
		tingkat: 4,
		judul: "Validasi komponen atau subsistem dalam ruang laboratorium"
	},
	{
		tingkat: 5,
		judul: "Validasi komponen atau subsistem dalam suatu lingkungan yang relevan"
	},
	{
		tingkat: 6,
		judul: "Demonstrasi model atau purwarupa sistem dan subsistem dalam suatu lingkungan yang relevan"
	},
	{
		tingkat: 7,
		judul: "Demonstrasi purwarupa sistem dalam lingkungan yang sebenarnya"
	},
	{
		tingkat: 8,
		judul: "Sistem telah melalui pengujian dan demonstrasi dalam lingkungan sebenarnya"
	},
	{
		tingkat: 9,
		judul: "Sistem benar-benar teruji dan terbukti melalui keberhasilan pengoperasian"
	}
];
/** Pengelompokan tingkat menurut jenis penelitian, sesuai diagram aslinya. */
var TKT_TAHAP = [
	{
		nama: "Penelitian Dasar",
		dari: 1,
		sampai: 3,
		warna: "#C0392B"
	},
	{
		nama: "Penelitian Terapan",
		dari: 4,
		sampai: 6,
		warna: "#E8A317"
	},
	{
		nama: "Penelitian Pengembangan",
		dari: 7,
		sampai: 9,
		warna: "#2E8B4A"
	}
];
/** Pengantar, kalimat asli dari halaman situs lama. */
var TKT_PENGANTAR = "Tingkat Kesiapan Teknologi adalah ukuran mengenai tingkat kesiapan sebuah teknologi, yaitu indikator yang menunjukkan seberapa siap atau matang suatu teknologi untuk diterapkan dan diadopsi oleh pengguna atau calon pengguna. Pengukurannya bersifat sistematis dan mendukung penilaian kematangan teknologi tertentu, sekaligus perbandingan kematangan antarteknologi.";
var TKT_DIAGRAM = "/tkt/diagram.png";
//#endregion
//#region resources/js/Pages/Public/tkt.tsx
function Page({ sections }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Informasi" }, { label: "TKT" }],
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Sembilan tingkat",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "kesiapan"
				}),
				" ",
				"teknologi."
			] }),
			lead: TKT_PENGANTAR
		}),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
					children: "Tahapan TKT"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "flex flex-col gap-6",
					children: TKT_TAHAP.map((tahap) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3 mb-3",
						children: [
							/* @__PURE__ */ jsx("span", {
								"aria-hidden": true,
								className: "w-9 h-3 shrink-0",
								style: { backgroundColor: tahap.warna }
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--color-absolute-zero)]",
								children: tahap.nama
							}),
							/* @__PURE__ */ jsxs("span", {
								className: "text-[13px] text-[var(--color-graphite)]",
								children: [
									"Tingkat ",
									tahap.dari,
									" sampai ",
									tahap.sampai
								]
							})
						]
					}), /* @__PURE__ */ jsx("ol", {
						className: "border-t border-[var(--color-outline-gray)]",
						children: TKT_TINGKAT.filter((t) => t.tingkat >= tahap.dari && t.tingkat <= tahap.sampai).map((t) => /* @__PURE__ */ jsxs("li", {
							className: "grid grid-cols-[3rem_1fr] gap-4 py-3.5 border-b border-[var(--color-outline-gray)] bg-white px-4",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-display text-[17px] font-bold tabular-nums",
								style: { color: tahap.warna },
								children: t.tingkat
							}), /* @__PURE__ */ jsx("span", {
								className: "text-[15px] text-[var(--color-absolute-zero)] leading-relaxed",
								children: t.judul
							})]
						}, t.tingkat))
					})] }, tahap.nama))
				}),
				/* @__PURE__ */ jsxs("figure", {
					className: "mt-10 border border-[var(--color-outline-gray)] bg-white",
					children: [/* @__PURE__ */ jsx("img", {
						src: TKT_DIAGRAM,
						alt: "Diagram alur sembilan tingkat kesiapan teknologi, dari penelitian dasar hingga penguasaan teknologi",
						loading: "lazy",
						className: "w-full"
					}), /* @__PURE__ */ jsx("figcaption", {
						className: "text-[13px] text-[var(--color-graphite)] px-4 py-3 border-t border-[var(--color-outline-gray)]",
						children: "Diagram alur TKT: penelitian dasar, penelitian terapan, dan penelitian pengembangan hingga penguasaan teknologi."
					})]
				})
			]
		}),
		/* @__PURE__ */ jsxs(Section, { children: [/* @__PURE__ */ jsx("h2", {
			className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
			children: "Buku Panduan"
		}), /* @__PURE__ */ jsx(MonevBerkas, { sections })] })
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=tkt-Br82CXe9.js.map