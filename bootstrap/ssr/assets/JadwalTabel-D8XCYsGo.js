import { n as formatTanggal, r as formatWaktu } from "./format-tanggal-DhCED5FK.js";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/components/ui/JadwalTabel.tsx
/**
* Tabel jadwal paparan, dipakai bersama oleh /layanan/monev dan
* /layanan/semhas karena bentuk datanya identik.
*
* Barisnya DIKELOMPOKKAN PER TANGGAL, bukan sekadar diberi rentang tanggal
* di tingkat jurusan. Jurusan Teknik berlangsung empat hari; tanpa
* pengelompokan ini pembaca tidak tahu pemakalah nomor 45 tampil hari yang
* mana. Nomor urut dihitung ulang tiap hari, mengikuti lampiran aslinya.
*/
function JadwalTabel({ data }) {
	const [aktif, setAktif] = useState(data[0]?.id ?? "");
	const [sesi, setSesi] = useState("penelitian");
	const jur = data.find((j) => j.id === aktif);
	if (!jur) return null;
	const daftar = sesi === "penelitian" ? jur.penelitian : jur.pkm;
	const peta = /* @__PURE__ */ new Map();
	for (const slot of daftar) {
		const t = slot.tanggal || "";
		if (!peta.has(t)) peta.set(t, []);
		peta.get(t).push(slot);
	}
	const perTanggal = Array.from(peta.entries()).sort((a, b) => a[0] === "" ? 1 : b[0] === "" ? -1 : a[0].localeCompare(b[0])).map(([tanggal, slot]) => ({
		tanggal,
		slot
	}));
	const semuaTanggal = Array.from(peta.keys()).filter(Boolean);
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
		className: "flex flex-wrap gap-2 mb-7",
		children: data.map((j) => {
			const on = j.id === aktif;
			return /* @__PURE__ */ jsxs("button", {
				onClick: () => setAktif(j.id),
				"aria-pressed": on,
				className: `px-4 py-2.5 text-[14px] font-medium border transition-colors ${on ? "bg-[var(--color-absolute-zero)] text-white border-[var(--color-absolute-zero)]" : "bg-white text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"}`,
				children: [j.jurusan, /* @__PURE__ */ jsxs("span", {
					className: on ? "text-white/60" : "text-[var(--color-silver-mist)]",
					children: [" ", j.penelitian.length + j.pkm.length]
				})]
			}, j.id);
		})
	}), /* @__PURE__ */ jsxs("div", {
		className: "border border-[var(--color-outline-gray)]",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "p-5 md:p-7 border-b border-[var(--color-outline-gray)] bg-[var(--color-whisper-white)]",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h3", {
					className: "font-display text-[22px] md:text-[26px] font-bold tracking-[-0.03em] text-[var(--color-absolute-zero)] leading-tight",
					children: ["Jurusan ", jur.jurusan]
				}), /* @__PURE__ */ jsx("p", {
					className: "text-[14px] text-[var(--color-graphite)] mt-1",
					children: semuaTanggal.length > 0 ? `${semuaTanggal.length} hari pelaksanaan` : "Tanggal belum tercatat"
				})] }), /* @__PURE__ */ jsxs("dl", {
					className: "flex gap-8",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dd", {
						className: "font-display text-[26px] font-bold tabular-nums text-[var(--color-absolute-zero)] leading-none",
						children: jur.penelitian.length
					}), /* @__PURE__ */ jsx("dt", {
						className: "text-[12px] text-[var(--color-graphite)] mt-1",
						children: "penelitian"
					})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dd", {
						className: "font-display text-[26px] font-bold tabular-nums text-[var(--color-absolute-zero)] leading-none",
						children: jur.pkm.length
					}), /* @__PURE__ */ jsx("dt", {
						className: "text-[12px] text-[var(--color-graphite)] mt-1",
						children: "pengabdian"
					})] })]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "flex gap-6 mt-6 -mb-5 md:-mb-7",
				children: ["penelitian", "pkm"].map((s) => /* @__PURE__ */ jsx("button", {
					onClick: () => setSesi(s),
					"aria-pressed": sesi === s,
					className: `pb-3 text-[14px] font-semibold border-b-2 transition-colors ${sesi === s ? "border-[var(--color-cosmic-candy)] text-[var(--color-absolute-zero)]" : "border-transparent text-[var(--color-graphite)] hover:text-[var(--color-absolute-zero)]"}`,
					children: s === "penelitian" ? "Penelitian" : "Pengabdian kepada Masyarakat"
				}, s))
			})]
		}), daftar.length === 0 ? /* @__PURE__ */ jsx("p", {
			className: "px-5 md:px-7 py-10 text-[14px] text-[var(--color-graphite)]",
			children: "Belum ada jadwal untuk sesi ini."
		}) : perTanggal.map((hari) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
			className: "px-5 md:px-7 py-2.5 bg-[var(--color-absolute-zero)] text-white text-[13px] font-semibold tracking-wide",
			children: [formatTanggal(hari.tanggal) || "Tanggal belum tercatat", /* @__PURE__ */ jsxs("span", {
				className: "text-white/60 font-normal",
				children: [
					" · ",
					hari.slot.length,
					" pemakalah"
				]
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ jsxs("table", {
				className: "w-full text-[14px] min-w-[560px]",
				children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
					className: "border-b border-[var(--color-outline-gray)]",
					children: [
						/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "text-left font-semibold text-[var(--color-graphite)] px-5 md:px-7 py-2.5 w-14",
							children: "No"
						}),
						/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "text-left font-semibold text-[var(--color-graphite)] py-2.5 pr-5 w-32",
							children: "Waktu"
						}),
						/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "text-left font-semibold text-[var(--color-graphite)] py-2.5",
							children: "Pemakalah"
						}),
						/* @__PURE__ */ jsx("th", {
							scope: "col",
							className: "text-left font-semibold text-[var(--color-graphite)] px-5 md:px-7 py-2.5 w-[16rem]",
							children: "Program studi"
						})
					]
				}) }), /* @__PURE__ */ jsx("tbody", { children: hari.slot.map((r, i) => /* @__PURE__ */ jsxs("tr", {
					className: "border-b border-[var(--color-outline-gray)] last:border-0",
					children: [
						/* @__PURE__ */ jsx("td", {
							className: "px-5 md:px-7 py-3 text-[var(--color-silver-mist)] tabular-nums",
							children: i + 1
						}),
						/* @__PURE__ */ jsx("td", {
							className: "py-3 pr-5 text-[var(--color-graphite)] tabular-nums whitespace-nowrap",
							children: formatWaktu(r.mulai, r.selesai)
						}),
						/* @__PURE__ */ jsx("td", {
							className: "py-3 pr-5 font-medium text-[var(--color-absolute-zero)]",
							children: r.nama
						}),
						/* @__PURE__ */ jsx("td", {
							className: "px-5 md:px-7 py-3 text-[var(--color-graphite)]",
							children: r.prodi
						})
					]
				}, `${hari.tanggal}-${i}`)) })]
			})
		})] }, hari.tanggal || "tanpa-tanggal"))]
	})] });
}
//#endregion
export { JadwalTabel as t };

//# sourceMappingURL=JadwalTabel-D8XCYsGo.js.map