import { t as PblText } from "./PblText-CJA4XxCk.js";
import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { t as MonevBerkas } from "./MonevBerkas-Abi9hsQs.js";
import { useId, useMemo, useRef, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/components/ui/PblTabel.tsx
var PAGE_SIZE = 4;
/**
* Tabel proyek Problem Based Learning.
*
* Disajikan sebagai kartu bertumpuk, bukan tabel lebar, karena tiap proyek
* punya delapan keterangan yang panjangnya tidak seragam. Dipaksa masuk
* tabel, kolom "Hasil" dan "Pemanfaatan" jadi terlalu sempit untuk dibaca.
*/
function PblTabel({ data }) {
	const [prodi, setProdi] = useState("semua");
	const [sumber, setSumber] = useState("semua");
	const [page, setPage] = useState(1);
	const listId = useId();
	const summaryRef = useRef(null);
	const daftarProdi = useMemo(() => Array.from(new Set(data.map((d) => d.prodi))).sort((a, b) => a.localeCompare(b)), [data]);
	const daftarSumber = useMemo(() => Array.from(new Set(data.map((d) => d.sumber))).sort((a, b) => a.localeCompare(b)), [data]);
	const hasil = useMemo(() => data.filter((d) => (prodi === "semua" || d.prodi === prodi) && (sumber === "semua" || d.sumber === sumber)), [
		data,
		prodi,
		sumber
	]);
	const pageCount = Math.max(1, Math.ceil(hasil.length / PAGE_SIZE));
	const currentPage = Math.min(page, pageCount);
	const start = (currentPage - 1) * PAGE_SIZE;
	const visible = hasil.slice(start, start + PAGE_SIZE);
	const paginationButtonClass = "border border-[var(--color-outline-gray)] px-3 py-2 text-sm font-semibold hover:bg-[var(--color-whisper-white)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40 disabled:cursor-not-allowed";
	function changePage(next) {
		setPage(Math.max(1, Math.min(next, pageCount)));
		summaryRef.current?.focus({ preventScroll: true });
		summaryRef.current?.scrollIntoView({
			block: "start",
			behavior: "instant"
		});
	}
	const tombol = (aktif) => `px-3.5 py-2 text-[13px] font-medium border transition-colors ${aktif ? "bg-[var(--color-absolute-zero)] text-white border-[var(--color-absolute-zero)]" : "bg-white text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"}`;
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap gap-2 mb-3",
			children: ["semua", ...daftarProdi].map((p) => /* @__PURE__ */ jsxs("button", {
				type: "button",
				onClick: () => {
					setProdi(p);
					setPage(1);
				},
				"aria-pressed": p === prodi,
				className: tombol(p === prodi),
				children: [p === "semua" ? "Semua program studi" : p, /* @__PURE__ */ jsxs("span", {
					className: p === prodi ? "text-white/60" : "text-[var(--color-silver-mist)]",
					children: [" ", p === "semua" ? data.length : data.filter((d) => d.prodi === p).length]
				})]
			}, p))
		}),
		/* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap gap-2 mb-6",
			children: ["semua", ...daftarSumber].map((x) => /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => {
					setSumber(x);
					setPage(1);
				},
				"aria-pressed": x === sumber,
				className: `px-3.5 py-1.5 text-[13px] font-semibold border transition-colors ${x === sumber ? "bg-[var(--color-cosmic-candy)] text-white border-[var(--color-cosmic-candy)]" : "bg-white text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-cosmic-candy)]"}`,
				children: x === "semua" ? "Semua sumber" : x
			}, x))
		}),
		/* @__PURE__ */ jsx("p", {
			ref: summaryRef,
			tabIndex: -1,
			role: "status",
			"aria-live": "polite",
			"aria-atomic": "true",
			className: "scroll-mt-[160px] text-[13px] text-[var(--color-graphite)] mb-5 focus-visible:outline-2 focus-visible:outline-offset-4",
			children: hasil.length > 0 ? `Menampilkan ${start + 1}–${Math.min(start + PAGE_SIZE, hasil.length)} dari ${hasil.length} proyek` : "0 proyek ditampilkan"
		}),
		hasil.length === 0 ? /* @__PURE__ */ jsx("div", {
			className: "border border-dashed border-[var(--color-outline-gray)] py-14 text-center text-[14px] text-[var(--color-graphite)]",
			children: "Tidak ada proyek yang cocok dengan penyaringan yang dipilih."
		}) : /* @__PURE__ */ jsx("ul", {
			id: listId,
			className: "grid items-start md:grid-cols-2 gap-5",
			children: visible.map((d, i) => /* @__PURE__ */ jsxs("li", {
				className: "min-w-0 border border-[var(--color-outline-gray)] bg-white p-5 sm:p-6 flex flex-col",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-2 mb-2.5",
						children: [/* @__PURE__ */ jsx("span", {
							className: "tabular-nums text-[10px] font-bold tracking-wider  text-white bg-[var(--color-absolute-zero)] px-1.5 py-0.5",
							children: d.sumber
						}), /* @__PURE__ */ jsx("span", {
							className: "text-[12px] text-[var(--color-graphite)]",
							children: d.prodi
						})]
					}),
					/* @__PURE__ */ jsx("h3", {
						className: "font-display text-[17px] font-bold leading-snug tracking-normal break-words text-[var(--color-absolute-zero)]",
						children: d.proyek
					}),
					/* @__PURE__ */ jsx("dl", {
						className: "mt-5 space-y-4",
						children: [
							{
								label: "Mitra",
								text: d.mitra
							},
							{
								label: "Bidang usaha mitra",
								text: d.bidang
							},
							{
								label: "Hasil PBL",
								text: d.hasil
							}
						].filter((field) => field.text?.trim()).map((field) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
							className: "mb-1.5 text-[12px] font-semibold text-[var(--color-absolute-zero)]",
							children: field.label
						}), /* @__PURE__ */ jsx("dd", { children: /* @__PURE__ */ jsx(PblText, {
							text: field.text,
							label: `${field.label} — ${d.proyek}`
						}, field.text) })] }, field.label))
					}),
					(d.sudah || d.belum) && /* @__PURE__ */ jsxs("div", {
						className: `text-[13px] mt-5 leading-relaxed border-l-2 pl-3 ${d.sudah ? "border-[var(--color-cosmic-candy)] text-[var(--color-absolute-zero)]" : "border-[var(--color-outline-gray)] text-[var(--color-graphite)]"}`,
						children: [/* @__PURE__ */ jsx("span", {
							className: "font-semibold",
							children: d.sudah ? "Sudah dimanfaatkan. " : "Belum dimanfaatkan. "
						}), /* @__PURE__ */ jsx(PblText, {
							text: d.sudah || d.belum,
							label: `Pemanfaatan — ${d.proyek}`
						}, d.sudah || d.belum)]
					}),
					d.mahasiswa && /* @__PURE__ */ jsxs("div", {
						className: "mt-3.5 pt-3.5 border-t border-[var(--color-outline-gray)]",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "text-[12px] font-semibold tracking-wider  text-[var(--color-graphite)]",
								children: d.peranNama === "ketua" ? "Ketua pelaksana" : "Mahasiswa pelaksana"
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-1.5",
								children: /* @__PURE__ */ jsx(PblText, {
									text: d.mahasiswa.split(/[;\r\n]+/).map((n) => n.trim()).filter(Boolean).join("\n"),
									label: `Mahasiswa pelaksana — ${d.proyek}`
								}, d.mahasiswa)
							}),
							d.peranNama === "ketua" && Number(d.jumlahMahasiswa) > 1 && /* @__PURE__ */ jsxs("p", {
								className: "text-[12px] text-[var(--color-graphite)] mt-1",
								children: [
									"bersama ",
									Number(d.jumlahMahasiswa) - 1,
									" mahasiswa lainnya"
								]
							})
						]
					}),
					/* @__PURE__ */ jsxs("dl", {
						className: "flex flex-wrap gap-x-6 gap-y-1 mt-auto pt-4 text-[12px] text-[var(--color-graphite)]",
						children: [
							d.waktu && /* @__PURE__ */ jsxs("div", {
								className: "flex gap-1.5",
								children: [/* @__PURE__ */ jsx("dt", {
									className: "font-semibold",
									children: "Waktu"
								}), /* @__PURE__ */ jsx("dd", { children: d.waktu })]
							}),
							d.jumlahMahasiswa && /* @__PURE__ */ jsxs("div", {
								className: "flex gap-1.5",
								children: [/* @__PURE__ */ jsx("dt", {
									className: "font-semibold",
									children: "Mahasiswa"
								}), /* @__PURE__ */ jsxs("dd", { children: [d.jumlahMahasiswa, " orang"] })]
							}),
							d.jumlahProdi && Number(d.jumlahProdi) > 1 && /* @__PURE__ */ jsxs("div", {
								className: "flex gap-1.5",
								children: [/* @__PURE__ */ jsx("dt", {
									className: "font-semibold",
									children: "Program studi"
								}), /* @__PURE__ */ jsxs("dd", { children: [d.jumlahProdi, " prodi"] })]
							})
						]
					})
				]
			}, `${d.prodi}-${d.proyek}-${start + i}`))
		}),
		pageCount > 1 && /* @__PURE__ */ jsxs("nav", {
			"aria-label": "Halaman proyek Problem Based Learning",
			className: "mt-6 border-t border-[var(--color-outline-gray)] pt-4 flex flex-wrap items-center justify-between gap-3",
			children: [
				/* @__PURE__ */ jsx("button", {
					type: "button",
					"aria-controls": listId,
					className: paginationButtonClass,
					disabled: currentPage === 1,
					onClick: () => changePage(currentPage - 1),
					children: "Sebelumnya"
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "text-xs tabular-nums text-[var(--color-graphite)]",
					children: [
						"Halaman ",
						currentPage,
						" dari ",
						pageCount
					]
				}),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					"aria-controls": listId,
					className: paginationButtonClass,
					disabled: currentPage === pageCount,
					onClick: () => changePage(currentPage + 1),
					children: "Berikutnya"
				})
			]
		})
	] });
}
//#endregion
//#region resources/js/Pages/Public/luaran.tsx
function Page({ sections: berkas, pblData: pbl }) {
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs: [{ label: "Informasi" }, { label: "Luaran" }],
			title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
				"Rekam",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-400)]",
					children: "luaran"
				}),
				" ",
				"riset & PkM dosen."
			] }),
			lead: "Formulir pendataan luaran penelitian dan pengabdian per tahun, serta daftar proyek Problem Based Learning yang dijalankan bersama mitra."
		}),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [
				/* @__PURE__ */ jsx("h2", {
					className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight",
					children: "Pendataan Luaran"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-[15px] md:text-base text-[var(--color-graphite)] mt-2 mb-9 max-w-[68ch] leading-relaxed",
					children: "Dosen pelaksana penelitian dan pengabdian mengisi capaian luarannya melalui formulir sesuai tahun pelaksanaan."
				}),
				/* @__PURE__ */ jsx(MonevBerkas, { sections: berkas })
			]
		}),
		/* @__PURE__ */ jsxs(Section, { children: [
			/* @__PURE__ */ jsx("h2", {
				className: "font-display text-[30px] md:text-[38px] font-bold tracking-[-0.035em] text-[var(--color-absolute-zero)] leading-tight",
				children: "Problem Based Learning"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-[15px] md:text-base text-[var(--color-graphite)] mt-2 mb-9 max-w-[68ch] leading-relaxed",
				children: "Proyek yang dikerjakan mahasiswa bersama mitra sebagai bagian dari pembelajaran berbasis masalah, beserta hasil dan pemanfaatannya."
			}),
			/* @__PURE__ */ jsx(PblTabel, { data: pbl })
		] })
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=luaran-Bc3rC69i.js.map