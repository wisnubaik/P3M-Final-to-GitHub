import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { useMemo, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/components/ui/KiTabel.tsx
/**
* Tabel karya Kekayaan Intelektual dengan penyaring program studi dan tahun.
*
* Program studi dipakai sebagai penyaring utama karena begitulah rekap
* aslinya dikelompokkan, dan itu pertanyaan yang paling sering dibawa
* pengunjung: karya apa saja yang lahir dari program studi tertentu.
*/
function KiTabel({ data }) {
	const [jenis, setJenis] = useState("semua");
	const [prodi, setProdi] = useState("semua");
	const [tahun, setTahun] = useState("semua");
	const [cari, setCari] = useState("");
	const [hal, setHal] = useState(1);
	const PER_HAL = 20;
	const ganti = (set) => (v) => {
		set(v);
		setHal(1);
	};
	const daftarJenis = useMemo(() => Array.from(new Set(data.map((d) => d.jenisKi))).sort((a, b) => a.localeCompare(b)), [data]);
	const daftarProdi = useMemo(() => Array.from(new Set(data.map((d) => d.prodi))).sort((a, b) => a.localeCompare(b)), [data]);
	const daftarTahun = useMemo(() => Array.from(new Set(data.map((d) => d.tahun))).sort((a, b) => b.localeCompare(a)), [data]);
	const hasil = useMemo(() => {
		const q = cari.toLowerCase().trim();
		return data.filter((d) => (jenis === "semua" || d.jenisKi === jenis) && (prodi === "semua" || d.prodi === prodi) && (tahun === "semua" || d.tahun === tahun) && (!q || d.judul.toLowerCase().includes(q) || d.ketua.toLowerCase().includes(q)));
	}, [
		data,
		jenis,
		prodi,
		tahun,
		cari
	]);
	const totalHal = Math.max(1, Math.ceil(hasil.length / PER_HAL));
	const halAktif = Math.min(hal, totalHal);
	const mulai = (halAktif - 1) * PER_HAL;
	const tampil = hasil.slice(mulai, mulai + PER_HAL);
	return /* @__PURE__ */ jsxs("div", { children: [
		daftarJenis.length > 1 && /* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap gap-2 mb-3",
			children: ["semua", ...daftarJenis].map((j) => {
				const on = j === jenis;
				return /* @__PURE__ */ jsx("button", {
					onClick: () => ganti(setJenis)(j),
					"aria-pressed": on,
					className: `px-3.5 py-2 text-[13px] font-semibold border transition-colors ${on ? "bg-[var(--color-cosmic-candy)] text-white border-[var(--color-cosmic-candy)]" : "bg-white text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-cosmic-candy)]"}`,
					children: j === "semua" ? "Semua jenis" : j
				}, j);
			})
		}),
		/* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap gap-2 mb-4",
			children: ["semua", ...daftarProdi].map((p) => {
				const on = p === prodi;
				const jml = p === "semua" ? data.length : data.filter((d) => d.prodi === p).length;
				return /* @__PURE__ */ jsxs("button", {
					onClick: () => ganti(setProdi)(p),
					"aria-pressed": on,
					className: `px-3.5 py-2 text-[13px] font-medium border transition-colors ${on ? "bg-[var(--color-absolute-zero)] text-white border-[var(--color-absolute-zero)]" : "bg-white text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"}`,
					children: [p === "semua" ? "Semua program studi" : p, /* @__PURE__ */ jsxs("span", {
						className: on ? "text-white/60" : "text-[var(--color-silver-mist)]",
						children: [" ", jml]
					})]
				}, p);
			})
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "flex flex-col sm:flex-row gap-3 mb-3",
			children: [/* @__PURE__ */ jsx("input", {
				value: cari,
				onChange: (e) => ganti(setCari)(e.target.value),
				placeholder: "Cari judul karya atau nama pencipta",
				"aria-label": "Cari karya",
				className: "flex-1 min-w-0 border border-[var(--color-outline-gray)] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[var(--color-absolute-zero)]"
			}), /* @__PURE__ */ jsxs("select", {
				value: tahun,
				onChange: (e) => ganti(setTahun)(e.target.value),
				"aria-label": "Saring menurut tahun",
				className: "border border-[var(--color-outline-gray)] px-3.5 py-2.5 text-[14px] bg-white focus:outline-none focus:border-[var(--color-absolute-zero)] sm:w-44",
				children: [/* @__PURE__ */ jsx("option", {
					value: "semua",
					children: "Semua tahun"
				}), daftarTahun.map((t) => /* @__PURE__ */ jsx("option", {
					value: t,
					children: t
				}, t))]
			})]
		}),
		/* @__PURE__ */ jsxs("p", {
			className: "text-[13px] text-[var(--color-graphite)] mb-6",
			children: [
				"Menampilkan ",
				hasil.length === 0 ? 0 : mulai + 1,
				"–",
				mulai + tampil.length,
				" dari",
				" ",
				hasil.length,
				" karya"
			]
		}),
		hasil.length === 0 ? /* @__PURE__ */ jsx("div", {
			className: "border border-dashed border-[var(--color-outline-gray)] py-14 text-center text-[14px] text-[var(--color-graphite)]",
			children: "Tidak ada karya yang cocok dengan penyaringan yang dipilih."
		}) : /* @__PURE__ */ jsx("div", {
			className: "border border-[var(--color-outline-gray)] overflow-x-auto",
			children: /* @__PURE__ */ jsxs("table", {
				className: "w-full text-[14px] min-w-[860px]",
				children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
					className: "bg-[var(--color-whisper-white)] border-b border-[var(--color-outline-gray)]",
					children: [
						/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "text-left font-semibold text-[var(--color-graphite)] px-5 py-3 w-14",
							children: "No"
						}),
						/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "text-left font-semibold text-[var(--color-graphite)] py-3 pr-5 w-20",
							children: "Tahun"
						}),
						/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "text-left font-semibold text-[var(--color-graphite)] py-3 pr-5",
							children: "Judul karya"
						}),
						/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "text-left font-semibold text-[var(--color-graphite)] py-3 pr-5 w-[17rem]",
							children: "Pencipta"
						}),
						/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "text-left font-semibold text-[var(--color-graphite)] py-3 pr-5 w-[13rem]",
							children: "Program studi"
						}),
						/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "text-left font-semibold text-[var(--color-graphite)] px-5 py-3 w-[12rem]",
							children: "Jenis"
						})
					]
				}) }), /* @__PURE__ */ jsx("tbody", { children: tampil.map((d, i) => /* @__PURE__ */ jsxs("tr", {
					className: "border-b border-[var(--color-outline-gray)] last:border-0 align-top",
					children: [
						/* @__PURE__ */ jsx("td", {
							className: "px-5 py-3 text-[var(--color-silver-mist)] tabular-nums",
							children: mulai + i + 1
						}),
						/* @__PURE__ */ jsx("td", {
							className: "py-3 pr-5 text-[var(--color-graphite)] tabular-nums",
							children: d.tahun
						}),
						/* @__PURE__ */ jsx("td", {
							className: "py-3 pr-5 font-medium text-[var(--color-absolute-zero)] leading-snug",
							children: d.judul
						}),
						/* @__PURE__ */ jsx("td", {
							className: "py-3 pr-5 text-[var(--color-graphite)] leading-snug",
							children: d.ketua.split(";").map((n, j) => /* @__PURE__ */ jsx("span", {
								className: "block",
								children: n.trim()
							}, j))
						}),
						/* @__PURE__ */ jsx("td", {
							className: "py-3 pr-5 text-[var(--color-graphite)]",
							children: d.prodi
						}),
						/* @__PURE__ */ jsxs("td", {
							className: "px-5 py-3 text-[var(--color-graphite)] leading-snug",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "block font-medium text-[var(--color-absolute-zero)]",
									children: d.jenisKi
								}),
								/* @__PURE__ */ jsx("span", {
									className: "block text-[13px]",
									children: d.bentuk
								}),
								d.status !== "Tidak tercatat" && /* @__PURE__ */ jsx("span", {
									className: "inline-block mt-1 tabular-nums text-[10px] font-bold tracking-wider  text-[var(--color-absolute-zero)] border border-[var(--color-outline-gray)] px-1.5 py-0.5",
									children: d.status
								})
							]
						})
					]
				}, `${d.tahun}-${d.judul}-${i}`)) })]
			})
		}),
		totalHal > 1 && /* @__PURE__ */ jsxs("div", {
			className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-5",
			children: [/* @__PURE__ */ jsxs("span", {
				className: "text-[13px] text-[var(--color-graphite)]",
				children: [
					"Halaman ",
					/* @__PURE__ */ jsx("strong", {
						className: "text-[var(--color-absolute-zero)]",
						children: halAktif
					}),
					" ",
					"dari ",
					totalHal
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => setHal(halAktif - 1),
					disabled: halAktif === 1,
					className: "px-3.5 py-2 text-[13px] font-semibold border border-[var(--color-outline-gray)] text-[var(--color-absolute-zero)] enabled:hover:border-[var(--color-absolute-zero)] transition-colors disabled:opacity-35 disabled:cursor-not-allowed",
					children: "Sebelumnya"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => setHal(halAktif + 1),
					disabled: halAktif === totalHal,
					className: "px-3.5 py-2 text-[13px] font-semibold border border-[var(--color-outline-gray)] text-[var(--color-absolute-zero)] enabled:hover:border-[var(--color-absolute-zero)] transition-colors disabled:opacity-35 disabled:cursor-not-allowed",
					children: "Berikutnya"
				})]
			})]
		})
	] });
}
//#endregion
//#region resources/js/Pages/Public/ki.tsx
function Page({ kiData: karya, sections: berkas }) {
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Layanan" }, { label: "Kekayaan Intelektual" }],
			title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
				"Karya yang",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "dilindungi"
				}),
				" ",
				"hak kekayaan intelektual."
			] }),
			lead: "Pencatatan hak cipta, paten, dan kekayaan intelektual lain atas karya dosen Politeknik Negeri Madiun, beserta formulir pengajuan insentifnya."
		}),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight",
					children: "Karya yang Tercatat"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-[15px] md:text-base text-[var(--color-graphite)] mt-2 mb-9 max-w-[68ch] leading-relaxed",
					children: "Seluruh karya sivitas Politeknik Negeri Madiun yang telah memperoleh pencatatan Kekayaan Intelektual. Gunakan filter di bawah untuk menelusuri per program studi atau per tahun."
				}),
				/* @__PURE__ */ jsx(KiTabel, { data: karya })
			]
		}),
		/* @__PURE__ */ jsxs(Section, { children: [/* @__PURE__ */ jsx("h2", {
			className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight mb-9",
			children: "Formulir dan Dokumen Pendukung"
		}), /* @__PURE__ */ jsx(MonevBerkas, { sections: berkas })] })
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=ki-DLzEyV0m.js.map