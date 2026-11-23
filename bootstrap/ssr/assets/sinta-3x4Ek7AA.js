import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/lib/sinta-content.ts
/**
* Isi halaman /informasi/sinta.
*
* Yang diterbitkan hanya bagian yang langsung dapat ditindaklanjuti dosen:
* tautan profil SINTA, templat pendataan, video tutorial resmi, ambang skor
* untuk pengajuan hibah, dan cara memeriksa skor.
*
* Dua hal dari situs lama tidak disertakan. Pertama, folder unggahan berkas
* SINTA, karena alamat unggahan yang terbuka berarti siapa pun dapat
* menaruh berkas ke folder P3M. Kedua, uraian rumus SINTA Score v.1 dan
* v.2 yang di situs lama disalin utuh dari artikel duniadosen.com; tautan
* sumbernya pun kini sudah mati. Menyalin ulang tulisan pihak lain bukan
* praktik yang patut untuk situs resmi, dan rumus resminya dapat berubah
* sewaktu-waktu mengikuti kebijakan SINTA.
*/
var SINTA_TAUTAN = [{
	label: "SINTA Score Politeknik Negeri Madiun",
	keterangan: "Peringkat dan capaian publikasi institusi",
	href: "https://sinta.kemdiktisaintek.go.id/affiliations?q=POLITEKNIK+NEGERI+MADIUN"
}, {
	label: "SINTA Score Author",
	keterangan: "Daftar dosen PNM beserta skor masing-masing",
	href: "https://sinta.kemdiktisaintek.go.id/affiliations/authors/571."
}];
/** Video tutorial resmi pengelolaan akun SINTA. */
var SINTA_TUTORIAL = [
	{
		label: "Login dan memperbarui data profil",
		href: "https://youtu.be/UhGOQuBiMKY"
	},
	{
		label: "Menambah atau memperbarui data buku",
		href: "https://youtu.be/LOMda6Ffn9Q"
	},
	{
		label: "Sinkronisasi data penelitian dan pengabdian",
		href: "https://youtu.be/FW7BjMayUv8"
	},
	{
		label: "Menambah atau memperbarui data IPR dan HKI",
		href: "https://youtu.be/S_CZRLjKsH8"
	},
	{
		label: "Menambah atau memperbarui produk dan prototipe",
		href: "https://youtu.be/pD_aPfR1pnU"
	}
];
/** Langkah memeriksa SINTA Score, disalin dari halaman situs lama. */
var SINTA_CARA_CEK = [
	"Buka laman SINTA di sinta.kemdiktisaintek.go.id.",
	"Pilih menu Author, lalu ketik nama lengkap dosen yang ingin diperiksa.",
	"Tekan Enter, kemudian pilih nama author yang sesuai.",
	"Tunggu profil author terbuka. Angka capaian tampil di samping foto.",
	"SINTA Score Overall adalah skor keseluruhan, sedangkan SINTA Score 3Y dihitung untuk tiga tahun terakhir."
];
/**
* Ambang SINTA Score Overall untuk pengajuan hibah DRTM. Angka ini
* ketentuan program, bukan hasil hitungan, sehingga perlu diperbarui tiap
* kali panduan hibah berubah.
*/
var SINTA_AMBANG = [
	{
		skema: "Penelitian Dasar",
		lingkup: "Fundamental dan Kerja Sama",
		jabatan: "-",
		saintek: "150",
		soshum: "50"
	},
	{
		skema: "Penelitian Terapan",
		lingkup: "Jalur Hilirisasi",
		jabatan: "-",
		saintek: "150",
		soshum: "50"
	},
	{
		skema: "Penelitian Terapan",
		lingkup: "Jalur Kepakaran",
		jabatan: "-",
		saintek: "1.500",
		soshum: "500"
	},
	{
		skema: "Penelitian Pengembangan",
		lingkup: "-",
		jabatan: "-",
		saintek: "150",
		soshum: "50"
	},
	{
		skema: "Pemberdayaan Berbasis Masyarakat",
		lingkup: "Pemberdayaan Masyarakat Pemula",
		jabatan: "Asisten Ahli",
		saintek: "20",
		soshum: "20"
	},
	{
		skema: "Pemberdayaan Berbasis Masyarakat",
		lingkup: "Pemberdayaan Kemitraan Masyarakat",
		jabatan: "Asisten Ahli",
		saintek: "50",
		soshum: "25"
	},
	{
		skema: "Pemberdayaan Berbasis Masyarakat",
		lingkup: "Pemberdayaan Masyarakat oleh Mahasiswa",
		jabatan: "Asisten Ahli",
		saintek: "50",
		soshum: "25"
	},
	{
		skema: "Pemberdayaan Berbasis Kewirausahaan",
		lingkup: "Tiga ruang lingkup",
		jabatan: "Lektor",
		saintek: "50",
		soshum: "25"
	},
	{
		skema: "Pemberdayaan Berbasis Wilayah",
		lingkup: "Pemberdayaan Wilayah dan Desa Binaan",
		jabatan: "Lektor",
		saintek: "50",
		soshum: "25"
	}
];
/** Gambar panduan unggah data, disalin ke /public/sinta agar dapat dibuka umum. */
var SINTA_GAMBAR = [{
	src: "/sinta/tutorial.png",
	judul: "Alur unggah data SINTA"
}, {
	src: "/sinta/keterangan.png",
	judul: "Keterangan pengisian templat"
}];
//#endregion
//#region resources/js/Pages/Public/sinta.tsx
function Page({ sections: templat }) {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Informasi" }, { label: "SINTA" }],
			title: /* @__PURE__ */ jsxs(Fragment, { children: [
				"Kinerja publikasi di",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "SINTA"
				}),
				"."
			] }),
			lead: "Science and Technology Index memeringkat kinerja publikasi peneliti, lembaga, dan jurnal di Indonesia berdasarkan publikasi, penelitian, pengabdian, kekayaan intelektual, buku, dan jejaring."
		}),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-8",
				children: "Profil SINTA PNM"
			}), /* @__PURE__ */ jsx("ul", {
				className: "grid sm:grid-cols-2 gap-3",
				children: SINTA_TAUTAN.map((t) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
					href: t.href,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "group block h-full border border-[var(--color-outline-gray)] bg-white p-6 hover:border-[var(--color-absolute-zero)] transition-colors",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "font-display text-[19px] font-bold tracking-[-0.02em] text-[var(--color-absolute-zero)] leading-snug block",
							children: t.label
						}),
						/* @__PURE__ */ jsx("span", {
							className: "text-[14px] text-[var(--color-graphite)] mt-1.5 block",
							children: t.keterangan
						}),
						/* @__PURE__ */ jsx("span", {
							className: "text-[13px] font-medium text-[var(--color-cosmic-candy)] mt-4 inline-block",
							children: "Buka di SINTA →"
						})
					]
				}) }, t.label))
			})]
		}),
		/* @__PURE__ */ jsxs(Section, { children: [
			/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight",
				children: "Pendataan Capaian"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-[15px] md:text-base text-[var(--color-graphite)] mt-2 mb-9 max-w-[68ch] leading-relaxed",
				children: "Unduh templat sesuai jenis kegiatan, isi seluruh kolomnya, lalu serahkan ke P3M untuk diverifikasi. Data buku, kekayaan intelektual, produk, dan prototipe diisi langsung melalui akun SINTA masing-masing."
			}),
			/* @__PURE__ */ jsx(MonevBerkas, { sections: templat }),
			/* @__PURE__ */ jsx("div", {
				className: "grid sm:grid-cols-2 gap-3 mt-10",
				children: SINTA_GAMBAR.map((g) => /* @__PURE__ */ jsxs("figure", {
					className: "border border-[var(--color-outline-gray)] bg-white",
					children: [/* @__PURE__ */ jsx("img", {
						src: g.src,
						alt: g.judul,
						loading: "lazy",
						className: "w-full"
					}), /* @__PURE__ */ jsx("figcaption", {
						className: "text-[13px] text-[var(--color-graphite)] px-4 py-3 border-t border-[var(--color-outline-gray)]",
						children: g.judul
					})]
				}, g.src))
			})
		] }),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-8",
				children: "Tutorial Pengelolaan Akun"
			}), /* @__PURE__ */ jsx("ol", {
				className: "grid md:grid-cols-2 gap-2.5",
				children: SINTA_TUTORIAL.map((t, i) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
					href: t.href,
					target: "_blank",
					rel: "noopener noreferrer",
					className: "group flex items-center gap-4 border border-[var(--color-outline-gray)] bg-white px-5 py-4 hover:border-[var(--color-absolute-zero)] transition-colors",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-display text-[15px] font-bold text-white bg-[var(--color-absolute-zero)] w-7 h-7 flex items-center justify-center shrink-0",
						children: i + 1
					}), /* @__PURE__ */ jsx("span", {
						className: "text-[15px] font-medium text-[var(--color-absolute-zero)] leading-snug",
						children: t.label
					})]
				}) }, t.href))
			})]
		}),
		/* @__PURE__ */ jsxs(Section, { children: [
			/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight",
				children: "Ambang Skor untuk Pengajuan Hibah"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-[15px] md:text-base text-[var(--color-graphite)] mt-2 mb-9 max-w-[68ch] leading-relaxed",
				children: "SINTA Score Overall menjadi salah satu syarat ketua pengusul pada hibah DRTM. Angka di bawah mengikuti panduan hibah yang berlaku dan dapat berubah setiap tahun."
			}),
			/* @__PURE__ */ jsx("div", {
				className: "border border-[var(--color-outline-gray)] overflow-x-auto",
				children: /* @__PURE__ */ jsxs("table", {
					className: "w-full text-[14px] min-w-[720px]",
					children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
						className: "bg-[var(--color-whisper-white)] border-b border-[var(--color-outline-gray)]",
						children: [
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								className: "text-left font-semibold text-[var(--color-graphite)] px-5 py-3",
								children: "Skema"
							}),
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								className: "text-left font-semibold text-[var(--color-graphite)] py-3 pr-5",
								children: "Ruang lingkup"
							}),
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								className: "text-left font-semibold text-[var(--color-graphite)] py-3 pr-5 w-[9rem]",
								children: "Jabatan minimal"
							}),
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								className: "text-right font-semibold text-[var(--color-graphite)] py-3 pr-5 w-[7rem]",
								children: "Saintek"
							}),
							/* @__PURE__ */ jsx("th", {
								scope: "col",
								className: "text-right font-semibold text-[var(--color-graphite)] px-5 py-3 w-[9rem]",
								children: "Soshum & seni"
							})
						]
					}) }), /* @__PURE__ */ jsx("tbody", { children: SINTA_AMBANG.map((a, i) => /* @__PURE__ */ jsxs("tr", {
						className: "border-b border-[var(--color-outline-gray)] last:border-0 align-top",
						children: [
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-3 font-medium text-[var(--color-absolute-zero)] leading-snug",
								children: a.skema
							}),
							/* @__PURE__ */ jsx("td", {
								className: "py-3 pr-5 text-[var(--color-graphite)] leading-snug",
								children: a.lingkup
							}),
							/* @__PURE__ */ jsx("td", {
								className: "py-3 pr-5 text-[var(--color-graphite)]",
								children: a.jabatan
							}),
							/* @__PURE__ */ jsx("td", {
								className: "py-3 pr-5 text-right tabular-nums font-medium text-[var(--color-absolute-zero)]",
								children: a.saintek
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-5 py-3 text-right tabular-nums font-medium text-[var(--color-absolute-zero)]",
								children: a.soshum
							})
						]
					}, i)) })]
				})
			})
		] }),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-8",
				children: "Cara Memeriksa SINTA Score"
			}), /* @__PURE__ */ jsx("ol", {
				className: "border-t border-[var(--color-outline-gray)] max-w-[74ch]",
				children: SINTA_CARA_CEK.map((langkah, i) => /* @__PURE__ */ jsxs("li", {
					className: "grid grid-cols-[2rem_1fr] gap-4 py-4 border-b border-[var(--color-outline-gray)]",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-display text-[15px] font-bold text-[var(--color-cosmic-candy)] tabular-nums",
						children: i + 1
					}), /* @__PURE__ */ jsx("span", {
						className: "text-[15px] text-[var(--color-graphite)] leading-relaxed",
						children: langkah
					})]
				}, i))
			})]
		})
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=sinta-3x4Ek7AA.js.map