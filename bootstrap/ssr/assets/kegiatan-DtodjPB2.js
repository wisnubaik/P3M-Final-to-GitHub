import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/components/ui/KegiatanKartu.tsx
/**
* Kartu kegiatan beserta galeri fotonya.
*
* Foto ditampilkan sebagai grid kecil di samping keterangan, bukan sebagai
* tumpukan besar seperti di situs lama. Alasannya: foto kegiatan berfungsi
* sebagai bukti pelaksanaan, jadi cukup terlihat dan dapat diperbesar bila
* perlu. Menyusunnya berjajar besar justru mendorong keterangan kegiatan,
* yang lebih informatif, turun jauh ke bawah.
*/
function KegiatanKartu({ data }) {
	if (data.length === 0) return null;
	return /* @__PURE__ */ jsx("ul", {
		className: "flex flex-col gap-3",
		children: data.map((k) => /* @__PURE__ */ jsx("li", {
			className: "border border-[var(--color-outline-gray)] bg-white p-6 md:p-8",
			children: /* @__PURE__ */ jsxs("div", {
				className: "grid lg:grid-cols-[minmax(0,1fr)_360px] gap-8",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("h3", {
						className: "font-display text-[21px] md:text-[25px] font-bold leading-snug tracking-[-0.025em] text-[var(--color-absolute-zero)] max-w-[36ch]",
						children: k.judul
					}),
					k.ringkasan && /* @__PURE__ */ jsx("p", {
						className: "text-[15px] text-[var(--color-graphite)] mt-3 leading-relaxed max-w-[62ch]",
						children: k.ringkasan
					}),
					/* @__PURE__ */ jsx("dl", {
						className: "mt-6 border-t border-[var(--color-outline-gray)]",
						children: [
							["Tanggal", k.tanggal],
							["Tempat", k.tempat],
							["Narasumber", k.narasumber]
						].filter(([, v]) => v).map(([label, v]) => /* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-[7rem_1fr] gap-4 py-2.5 border-b border-[var(--color-outline-gray)]",
							children: [/* @__PURE__ */ jsx("dt", {
								className: "text-[12px] font-semibold tracking-wider  text-[var(--color-graphite)] pt-0.5",
								children: label
							}), /* @__PURE__ */ jsx("dd", {
								className: "text-[14px] text-[var(--color-absolute-zero)] leading-snug",
								children: v
							})]
						}, label))
					})
				] }), k.foto.length > 0 && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
					className: "text-[12px] font-semibold tracking-wider  text-[var(--color-graphite)] mb-2.5",
					children: "Dokumentasi"
				}), /* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-3 lg:grid-cols-2 gap-2",
					children: k.foto.map((src, i) => /* @__PURE__ */ jsx("a", {
						href: src,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "relative block aspect-[4/3] overflow-hidden border border-[var(--color-outline-gray)] group",
						children: /* @__PURE__ */ jsx("img", {
							src,
							alt: `Dokumentasi foto ${i + 1}`,
							loading: "lazy",
							className: "absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
						})
					}, src))
				})] })]
			})
		}, k.judul))
	});
}
//#endregion
//#region resources/js/Pages/Public/kegiatan.tsx
function Page({ activities: kegiatan, sections: berkas }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Informasi" }, { label: "Kegiatan" }],
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Jejak",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "kegiatan"
				}),
				" ",
				"P3M."
			] }),
			lead: "Workshop, sosialisasi, dan serah terima produk hilirisasi yang diselenggarakan P3M Politeknik Negeri Madiun, beserta dokumentasi pelaksanaannya."
		}),
		kegiatan.length > 0 && /* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
				children: "Pelaksanaan Kegiatan"
			}), /* @__PURE__ */ jsx(KegiatanKartu, { data: kegiatan })]
		}),
		/* @__PURE__ */ jsxs(Section, { children: [/* @__PURE__ */ jsx("h2", {
			className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
			children: "Dokumentasi dan Berkas Pendukung"
		}), /* @__PURE__ */ jsx(MonevBerkas, { sections: berkas })] })
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=kegiatan-DtodjPB2.js.map