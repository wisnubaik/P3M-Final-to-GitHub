import { i as trendFromSummary, r as summarizeByYear } from "./riset-entries-DmGd4G5u.js";
import { t as SiteLayout } from "./SiteLayout-lFU5jqVk.js";
import { t as Section } from "./Section-2NKVZ3ku.js";
import { n as StaggerItem, t as StaggerContainer } from "./RevealStagger-CL-Ahaxk.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { useId, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, FileText, TrendingUp, Wallet } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "framer-motion";
//#region resources/js/components/ui/TrendChart.tsx
function buildSmoothPath(points) {
	if (points.length === 0) return "";
	if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
	let d = `M ${points[0].x} ${points[0].y}`;
	for (let i = 0; i < points.length - 1; i++) {
		const p0 = points[i - 1] ?? points[i];
		const p1 = points[i];
		const p2 = points[i + 1];
		const p3 = points[i + 2] ?? p2;
		const cp1x = p1.x + (p2.x - p0.x) / 6;
		const cp1y = p1.y + (p2.y - p0.y) / 6;
		const cp2x = p2.x - (p3.x - p1.x) / 6;
		const cp2y = p2.y - (p3.y - p1.y) / 6;
		d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
	}
	return d;
}
function TrendChart({ title = "Tren per Tahun", subtitle, data, color = "var(--color-absolute-zero)" }) {
	const [hover, setHover] = useState(null);
	const width = 1e3;
	const height = 340;
	const padL = 44;
	const padT = 42;
	const { linePath, areaPath, points, yTicks, maxVal } = useMemo(() => {
		const values = data.map((d) => d.value);
		const rawMax = Math.max(1, ...values);
		const step = rawMax <= 10 ? 2 : rawMax <= 50 ? 10 : rawMax <= 200 ? 20 : 50;
		const maxVal = Math.ceil(rawMax * 1.15 / step) * step;
		const innerW = 912;
		const innerH = 262;
		const pts = data.map((d, i) => {
			return {
				x: padL + (data.length === 1 ? innerW / 2 : i / (data.length - 1) * innerW),
				y: 304 - d.value / maxVal * innerH,
				...d
			};
		});
		const linePath = buildSmoothPath(pts);
		return {
			linePath,
			areaPath: pts.length ? `${linePath} L ${pts[pts.length - 1].x} 304 L ${pts[0].x} 304 Z` : "",
			points: pts,
			yTicks: [
				0,
				.25,
				.5,
				.75,
				1
			].map((f) => Math.round(maxVal * f)),
			maxVal
		};
	}, [
		data,
		width,
		height
	]);
	const innerH = 262;
	const gradId = `trend-grad-${useId().replace(/:/g, "")}`;
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white rounded-2xl border border-[var(--color-outline-gray)] overflow-hidden",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-start gap-3 p-6 md:p-7 pb-4",
			children: [/* @__PURE__ */ jsx("div", {
				className: "w-10 h-10 rounded-xl bg-[var(--color-whisper-white)] flex items-center justify-center shrink-0",
				children: /* @__PURE__ */ jsx(TrendingUp, {
					className: "w-5 h-5 text-[var(--color-absolute-zero)]",
					strokeWidth: 2
				})
			}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
				className: "font-display text-lg font-bold text-[var(--color-absolute-zero)] tracking-[-0.02em]",
				children: title
			}), subtitle && /* @__PURE__ */ jsx("div", {
				className: "text-sm text-[var(--color-graphite)] mt-0.5",
				children: subtitle
			})] })]
		}), /* @__PURE__ */ jsxs("div", {
			className: "px-3 md:px-6 pb-6 overflow-x-auto",
			tabIndex: 0,
			role: "region",
			"aria-label": `${title}, geser untuk melihat semua tahun`,
			children: [data.length === 0 && /* @__PURE__ */ jsx("p", {
				className: "py-6 text-sm text-[var(--color-graphite)]",
				children: "Belum ada data untuk ditampilkan."
			}), /* @__PURE__ */ jsxs("svg", {
				viewBox: `0 0 ${width} ${height}`,
				className: "w-full h-auto min-w-[640px]",
				preserveAspectRatio: "xMidYMid meet",
				role: "img",
				"aria-label": title,
				children: [
					/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", {
						id: gradId,
						x1: "0",
						y1: "0",
						x2: "0",
						y2: "1",
						children: [/* @__PURE__ */ jsx("stop", {
							offset: "0%",
							stopColor: color,
							stopOpacity: "0.28"
						}), /* @__PURE__ */ jsx("stop", {
							offset: "100%",
							stopColor: color,
							stopOpacity: "0"
						})]
					}) }),
					yTicks.map((t, i) => {
						const y = 304 - t / maxVal * innerH;
						return /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("line", {
							x1: padL,
							x2: 956,
							y1: y,
							y2: y,
							stroke: "var(--color-outline-gray)",
							strokeDasharray: "4 5",
							strokeWidth: "1"
						}), /* @__PURE__ */ jsx("text", {
							x: 34,
							y: y + 4,
							textAnchor: "end",
							fontSize: "12",
							fill: "var(--color-graphite)",
							children: t
						})] }, i);
					}),
					/* @__PURE__ */ jsx("line", {
						x1: padL,
						x2: 956,
						y1: 304,
						y2: 304,
						stroke: "var(--color-silver-mist)",
						strokeWidth: "1.5"
					}),
					/* @__PURE__ */ jsx(motion.path, {
						d: areaPath,
						fill: `url(#${gradId})`,
						initial: { opacity: 0 },
						whileInView: { opacity: 1 },
						viewport: { once: true },
						transition: { duration: .6 }
					}),
					/* @__PURE__ */ jsx(motion.path, {
						d: linePath,
						fill: "none",
						stroke: color,
						strokeWidth: "2.5",
						strokeLinecap: "round",
						initial: { pathLength: 0 },
						whileInView: { pathLength: 1 },
						viewport: { once: true },
						transition: {
							duration: 1,
							ease: "easeOut"
						}
					}),
					points.map((p, i) => /* @__PURE__ */ jsxs("g", { children: [
						/* @__PURE__ */ jsx("circle", {
							cx: p.x,
							cy: p.y,
							r: hover === i ? 6 : 4,
							fill: "white",
							stroke: color,
							strokeWidth: "2.5",
							style: { transition: "r 0.15s ease" }
						}),
						hover === i && /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("rect", {
							x: p.x - 26,
							y: p.y - 34,
							width: "52",
							height: "22",
							rx: "6",
							fill: "var(--color-absolute-zero)"
						}), /* @__PURE__ */ jsx("text", {
							x: p.x,
							y: p.y - 19,
							textAnchor: "middle",
							fontSize: "12",
							fontWeight: "700",
							fill: "white",
							children: p.value
						})] }),
						/* @__PURE__ */ jsx("rect", {
							x: p.x - width / data.length / 2,
							y: padT,
							width: width / data.length,
							height: innerH,
							fill: "transparent",
							onMouseEnter: () => setHover(i),
							onMouseLeave: () => setHover(null)
						}),
						/* @__PURE__ */ jsx("text", {
							x: p.x,
							y: 328,
							textAnchor: i === 0 ? "start" : i === points.length - 1 ? "end" : "middle",
							fontSize: "12",
							fill: "var(--color-graphite)",
							children: p.year
						})
					] }, i))
				]
			})]
		})]
	});
}
//#endregion
//#region resources/js/components/ui/RisetTable.tsx
/** Jumlah baris per halaman tabel. biar daftar 589 judul nggak memanjang ke bawah. */
var PER_PAGE = 15;
/** "Rp 5.300.000", dipakai di kolom tabel & baris rekap. */
function rupiah(n) {
	return "Rp " + new Intl.NumberFormat("id-ID").format(n);
}
/**
* Versi ringkas buat kartu angka besar: "Rp 1,34 M" / "Rp 335,58 Jt".
* Nominal total per tahun bisa sampai belasan digit. kalau ditulis penuh,
* angkanya kepotong / turun baris di layar HP.
*/
function rupiahRingkas(n) {
	if (n >= 1e9) return `Rp ${(n / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 2 })} M`;
	if (n >= 1e6) return `Rp ${(n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 2 })} Jt`;
	return rupiah(n);
}
function StatCard({ icon, label, value, note }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white border border-[var(--color-outline-gray)] rounded-2xl p-5 md:p-6 flex items-start gap-4",
		children: [/* @__PURE__ */ jsx("div", {
			className: "w-10 h-10 rounded-xl bg-[var(--color-whisper-white)] flex items-center justify-center shrink-0",
			children: icon
		}), /* @__PURE__ */ jsxs("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "text-[13px] font-medium text-[var(--color-graphite)]",
					children: label
				}),
				/* @__PURE__ */ jsx("div", {
					className: "font-display text-2xl md:text-3xl font-bold text-[var(--color-absolute-zero)] tracking-[-0.03em] mt-0.5 break-words",
					children: value
				}),
				/* @__PURE__ */ jsx("div", {
					className: "text-[12px] text-[var(--color-graphite)] mt-1",
					children: note
				})
			]
		})]
	});
}
/** Kolom "Peneliti": ketua di baris paling atas, dua anggota di bawahnya. */
function Peneliti({ entry }) {
	const anggota = [entry.member1, entry.member2].filter(Boolean);
	return /* @__PURE__ */ jsxs("div", {
		className: "leading-snug",
		children: [/* @__PURE__ */ jsx("div", {
			className: "font-semibold text-[var(--color-absolute-zero)]",
			children: entry.leader || /* @__PURE__ */ jsx("span", {
				className: "text-[var(--color-graphite)] italic font-normal",
				children: "Belum tercatat"
			})
		}), anggota.map((a, i) => /* @__PURE__ */ jsx("div", {
			className: "text-[var(--color-graphite)] text-[13px] mt-0.5",
			children: a
		}, i))]
	});
}
function RisetTable({ entries, summary, unitLabel = "judul penelitian" }) {
	const [year, setYear] = useState("all");
	const [search, setSearch] = useState("");
	const [page, setPage] = useState(1);
	const pilihTahun = (y) => {
		setYear(y);
		setPage(1);
	};
	const ubahPencarian = (q) => {
		setSearch(q);
		setPage(1);
	};
	const years = useMemo(() => summary.map((s) => s.year).sort((a, b) => b.localeCompare(a)), [summary]);
	const filtered = useMemo(() => {
		const q = search.toLowerCase().trim();
		return entries.filter((e) => {
			const cocokTahun = year === "all" || e.year === year;
			const cocokCari = !q || e.title.toLowerCase().includes(q) || e.leader.toLowerCase().includes(q) || e.member1.toLowerCase().includes(q) || e.member2.toLowerCase().includes(q);
			return cocokTahun && cocokCari;
		});
	}, [
		entries,
		year,
		search
	]);
	const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
	const currentPage = Math.min(page, totalPages);
	const mulai = (currentPage - 1) * PER_PAGE;
	const paged = filtered.slice(mulai, mulai + PER_PAGE);
	const totalJudul = filtered.length;
	const totalDana = filtered.reduce((a, e) => a + e.funding, 0);
	const labelPeriode = year === "all" ? `${years.length} tahun terdata` : `Tahun ${year}`;
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6",
			children: [/* @__PURE__ */ jsx(StatCard, {
				icon: /* @__PURE__ */ jsx(FileText, {
					className: "w-5 h-5 text-[var(--color-absolute-zero)]",
					strokeWidth: 2
				}),
				label: `Jumlah ${unitLabel}`,
				value: String(totalJudul),
				note: labelPeriode
			}), /* @__PURE__ */ jsx(StatCard, {
				icon: /* @__PURE__ */ jsx(Wallet, {
					className: "w-5 h-5 text-[var(--color-absolute-zero)]",
					strokeWidth: 2
				}),
				label: "Nominal pendanaan",
				value: rupiahRingkas(totalDana),
				note: totalDana > 0 ? rupiah(totalDana) : "Nominal belum tercatat"
			})]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "flex flex-col md:flex-row md:items-center gap-3 mb-5",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2 flex-1",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => pilihTahun("all"),
					className: `px-3.5 py-1.5 text-[13px] font-semibold border transition-colors ${year === "all" ? "bg-[var(--color-absolute-zero)] text-white border-[var(--color-absolute-zero)]" : "text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"}`,
					children: "Semua tahun"
				}), years.map((y) => /* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => pilihTahun(y),
					className: `px-3.5 py-1.5 text-[13px] font-semibold border transition-colors ${year === y ? "bg-[var(--color-absolute-zero)] text-white border-[var(--color-absolute-zero)]" : "text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"}`,
					children: y
				}, y))]
			}), /* @__PURE__ */ jsx("input", {
				value: search,
				onChange: (e) => ubahPencarian(e.target.value),
				placeholder: "Cari judul atau nama peneliti...",
				"aria-label": "Cari judul atau nama peneliti",
				className: "md:w-72 border border-[var(--color-outline-gray)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)]"
			})]
		}),
		filtered.length === 0 ? /* @__PURE__ */ jsxs(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			className: "text-center py-16 border border-dashed border-[var(--color-outline-gray)]",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-1",
					children: "Tidak ada hasil"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "text-[var(--color-graphite)] text-sm mb-4",
					children: "Coba ganti tahun atau kata kunci pencarian."
				}),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: () => {
						setYear("all");
						setSearch("");
						setPage(1);
					},
					className: "inline-flex items-center px-4 py-2 border border-[var(--color-outline-gray)] text-sm font-semibold text-[var(--color-absolute-zero)] hover:border-[var(--color-absolute-zero)] transition-colors",
					children: "Reset filter & pencarian"
				})
			]
		}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
			/* @__PURE__ */ jsx("div", {
				className: "hidden md:block border border-[var(--color-outline-gray)] overflow-hidden",
				children: /* @__PURE__ */ jsxs("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
						className: "bg-[var(--color-whisper-white)] border-b border-[var(--color-outline-gray)]",
						children: [
							/* @__PURE__ */ jsx("th", {
								className: "text-left px-4 py-3 font-semibold text-[var(--color-graphite)] w-14",
								children: "No"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "text-left px-4 py-3 font-semibold text-[var(--color-graphite)]",
								children: "Judul"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "text-left px-4 py-3 font-semibold text-[var(--color-graphite)] w-[280px]",
								children: "Peneliti"
							}),
							/* @__PURE__ */ jsx("th", {
								className: "text-right px-4 py-3 font-semibold text-[var(--color-graphite)] w-[170px]",
								children: "Jumlah pendanaan"
							})
						]
					}) }), /* @__PURE__ */ jsx("tbody", { children: paged.map((e, i) => /* @__PURE__ */ jsxs("tr", {
						className: "border-b border-[var(--color-outline-gray)] last:border-0 hover:bg-[var(--color-whisper-white)] align-top",
						children: [
							/* @__PURE__ */ jsx("td", {
								className: "px-4 py-3 text-[var(--color-graphite)] tabular-nums text-[12px]",
								children: mulai + i + 1
							}),
							/* @__PURE__ */ jsxs("td", {
								className: "px-4 py-3 text-[var(--color-absolute-zero)]",
								children: [/* @__PURE__ */ jsx("div", {
									className: "leading-snug",
									children: e.title || /* @__PURE__ */ jsx("span", {
										className: "italic text-[var(--color-graphite)]",
										children: "Judul belum tercatat"
									})
								}), year === "all" && /* @__PURE__ */ jsx("span", {
									className: "inline-block mt-1.5 tabular-nums text-[10px] font-bold tracking-wider text-[var(--color-graphite)] border border-[var(--color-outline-gray)] px-1.5 py-0.5",
									children: e.year
								})]
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-4 py-3",
								children: /* @__PURE__ */ jsx(Peneliti, { entry: e })
							}),
							/* @__PURE__ */ jsx("td", {
								className: "px-4 py-3 text-right whitespace-nowrap font-medium text-[var(--color-absolute-zero)]",
								children: e.funding > 0 ? rupiah(e.funding) : /* @__PURE__ */ jsx("span", {
									className: "italic font-normal text-[var(--color-graphite)]",
									children: "Belum tercatat"
								})
							})
						]
					}, `${e.year}-${i}-${e.title}`)) })]
				})
			}),
			/* @__PURE__ */ jsx(StaggerContainer, {
				className: "md:hidden flex flex-col gap-3",
				children: paged.map((e, i) => /* @__PURE__ */ jsx(StaggerItem, { children: /* @__PURE__ */ jsxs("div", {
					className: "border border-[var(--color-outline-gray)] p-4 bg-white",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2 mb-2",
							children: [/* @__PURE__ */ jsx("span", {
								className: "tabular-nums text-[10px] font-bold tracking-wider text-white bg-[var(--color-absolute-zero)] px-1.5 py-0.5",
								children: e.year
							}), /* @__PURE__ */ jsxs("span", {
								className: "tabular-nums text-[11px] text-[var(--color-graphite)]",
								children: ["#", mulai + i + 1]
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "font-semibold text-[var(--color-absolute-zero)] leading-snug mb-2.5",
							children: e.title || "Judul belum tercatat"
						}),
						/* @__PURE__ */ jsx("div", {
							className: "text-[13px] mb-2.5",
							children: /* @__PURE__ */ jsx(Peneliti, { entry: e })
						}),
						/* @__PURE__ */ jsx("div", {
							className: "text-sm font-semibold text-[var(--color-absolute-zero)] pt-2.5 border-t border-[var(--color-outline-gray)]",
							children: e.funding > 0 ? rupiah(e.funding) : "Pendanaan belum tercatat"
						})
					]
				}) }, `${e.year}-${i}-${e.title}`))
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-5",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-[13px] text-[var(--color-graphite)]",
					children: [
						"Menampilkan",
						" ",
						/* @__PURE__ */ jsxs("strong", {
							className: "text-[var(--color-absolute-zero)]",
							children: [
								mulai + 1,
								"–",
								mulai + paged.length
							]
						}),
						" ",
						"dari ",
						totalJudul,
						" data"
					]
				}), totalPages > 1 && /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setPage(currentPage - 1),
							disabled: currentPage === 1,
							"aria-label": "Halaman sebelumnya",
							className: "inline-flex items-center gap-1 px-3 py-2 text-[13px] font-semibold border border-[var(--color-outline-gray)] text-[var(--color-absolute-zero)] enabled:hover:border-[var(--color-absolute-zero)] transition-colors disabled:opacity-35 disabled:cursor-not-allowed",
							children: [/* @__PURE__ */ jsx(ChevronLeft, {
								className: "w-4 h-4",
								strokeWidth: 2.5
							}), "Sebelumnya"]
						}),
						/* @__PURE__ */ jsxs("span", {
							className: "text-[13px] text-[var(--color-graphite)] px-2 whitespace-nowrap",
							children: [
								"Hal.",
								" ",
								/* @__PURE__ */ jsx("strong", {
									className: "text-[var(--color-absolute-zero)]",
									children: currentPage
								}),
								" ",
								"dari ",
								totalPages
							]
						}),
						/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => setPage(currentPage + 1),
							disabled: currentPage === totalPages,
							"aria-label": "Halaman berikutnya",
							className: "inline-flex items-center gap-1 px-3 py-2 text-[13px] font-semibold border border-[var(--color-outline-gray)] text-[var(--color-absolute-zero)] enabled:hover:border-[var(--color-absolute-zero)] transition-colors disabled:opacity-35 disabled:cursor-not-allowed",
							children: ["Berikutnya", /* @__PURE__ */ jsx(ChevronRight, {
								className: "w-4 h-4",
								strokeWidth: 2.5
							})]
						})
					]
				})]
			})
		] }),
		summary.length > 1 && /* @__PURE__ */ jsxs("div", {
			className: "mt-10",
			children: [
				/* @__PURE__ */ jsx("h3", {
					className: "font-display text-lg font-bold text-[var(--color-absolute-zero)] mb-3",
					children: "Rekap per tahun"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "border border-[var(--color-outline-gray)] overflow-x-auto",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full text-sm min-w-[380px]",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "bg-[var(--color-whisper-white)] border-b border-[var(--color-outline-gray)]",
							children: [
								/* @__PURE__ */ jsx("th", {
									className: "text-left px-4 py-2.5 font-semibold text-[var(--color-graphite)]",
									children: "Tahun"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "text-right px-4 py-2.5 font-semibold text-[var(--color-graphite)]",
									children: "Jumlah"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "text-right px-4 py-2.5 font-semibold text-[var(--color-graphite)]",
									children: "Nominal"
								})
							]
						}) }), /* @__PURE__ */ jsx("tbody", { children: [...summary].reverse().map((s) => /* @__PURE__ */ jsxs("tr", {
							onClick: () => pilihTahun(year === s.year ? "all" : s.year),
							className: `border-b border-[var(--color-outline-gray)] last:border-0 cursor-pointer transition-colors ${year === s.year ? "bg-[var(--color-whisper-white)]" : "hover:bg-[var(--color-whisper-white)]"}`,
							children: [
								/* @__PURE__ */ jsx("td", {
									className: "px-4 py-2.5 font-medium text-[var(--color-absolute-zero)]",
									children: s.year
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-4 py-2.5 text-right text-[var(--color-absolute-zero)]",
									children: s.count
								}),
								/* @__PURE__ */ jsx("td", {
									className: "px-4 py-2.5 text-right text-[var(--color-absolute-zero)] whitespace-nowrap",
									children: s.funding > 0 ? rupiah(s.funding) : "—"
								})
							]
						}, s.year)) })]
					})
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-[12px] text-[var(--color-graphite)] mt-2",
					children: "Klik salah satu baris untuk memfilter tabel di atas ke tahun tersebut."
				})
			]
		})
	] });
}
//#endregion
//#region resources/js/components/ui/RisetPage.tsx
/**
* Kerangka halaman Penelitian / PkM (Internal, Eksternal, Unggulan).
*
* Yang DIPUBLIKASIKAN cuma tiga hal: grafik tren, angka rekap (jumlah &
* nominal, bisa difilter per tahun), dan tabel judul-peneliti-pendanaan.
* File dokumen mentahnya TIDAK ditampilkan di sini. semuanya disimpan di
* Data Internal P3M-PNM di panel admin.
*
* Menggantikan RepoPage yang dulu dipakai halaman-halaman ini (RepoPage
* sendiri masih dipakai halaman lain, jadi tidak dihapus).
*/
function RisetPage({ crumbs, title, lead, entries, summary, trendData, trendTitle, trendSubtitle, unitLabel = "judul penelitian", tableTitle = "Daftar Penelitian", tableNote }) {
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			crumbs,
			title,
			lead
		}),
		trendData.length > 1 && /* @__PURE__ */ jsx(Section, {
			className: "!py-0 !pb-10 md:!pb-12",
			children: /* @__PURE__ */ jsx(TrendChart, {
				title: trendTitle,
				subtitle: trendSubtitle,
				data: trendData
			})
		}),
		/* @__PURE__ */ jsxs(Section, {
			className: trendData.length > 1 ? "!pt-0" : void 0,
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-6",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-display text-2xl md:text-3xl font-bold text-[var(--color-absolute-zero)] tracking-[-0.025em]",
					children: tableTitle
				}), tableNote && /* @__PURE__ */ jsx("p", {
					className: "text-[var(--color-graphite)] tracking-[-0.35px] mt-1.5 max-w-[70ch]",
					children: tableNote
				})]
			}), entries.length === 0 ? /* @__PURE__ */ jsxs("div", {
				className: "text-center py-16 border border-dashed border-[var(--color-outline-gray)]",
				children: [/* @__PURE__ */ jsx("div", {
					className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-1",
					children: "Data belum tersedia"
				}), /* @__PURE__ */ jsx("div", {
					className: "text-[var(--color-graphite)] text-sm",
					children: "Daftar untuk kategori ini belum diisi di panel admin."
				})]
			}) : /* @__PURE__ */ jsx(RisetTable, {
				entries,
				summary,
				unitLabel
			})]
		})
	] });
}
//#endregion
//#region resources/js/Pages/Research/Show.tsx
function Page0({ entries }) {
	const summary = summarizeByYear(entries);
	return /* @__PURE__ */ jsx(RisetPage, {
		crumbs: [{
			label: "Penelitian",
			href: "/penelitian"
		}, { label: "Internal" }],
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Skema penelitian",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "kompetitif"
			}),
			" ",
			"dari DIPA internal."
		] }),
		lead: "Skema penelitian yang didanai dari DIPA Politeknik Negeri Madiun untuk dosen seluruh program studi.",
		entries,
		summary,
		trendData: trendFromSummary(summary),
		trendTitle: "Tren Penelitian Internal",
		trendSubtitle: "Jumlah judul penelitian kompetitif internal per tahun",
		unitLabel: "judul penelitian",
		tableTitle: "Daftar Penelitian Internal",
		tableNote: "Judul, tim peneliti, dan nominal pendanaan penelitian kompetitif internal. Gunakan filter tahun untuk melihat jumlah dan nominal pada tahun tertentu."
	});
}
function Page1({ entries }) {
	const summary = summarizeByYear(entries);
	return /* @__PURE__ */ jsx(RisetPage, {
		crumbs: [{
			label: "Penelitian",
			href: "/penelitian"
		}, { label: "Eksternal" }],
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Didanai",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "eksternal"
			}),
			" ",
			"dari BIMA dan mitra industri."
		] }),
		lead: "Pendanaan penelitian dari BIMA Kemdiktisaintek dan mitra eksternal lainnya.",
		entries,
		summary,
		trendData: trendFromSummary(summary),
		trendTitle: "Tren Penelitian Eksternal",
		trendSubtitle: "Jumlah judul penelitian berpendanaan eksternal per tahun",
		unitLabel: "judul penelitian",
		tableTitle: "Daftar Penelitian Eksternal",
		tableNote: "Judul, tim peneliti, dan nominal pendanaan penelitian dari sumber eksternal. Gunakan filter tahun untuk melihat jumlah dan nominal pada tahun tertentu."
	});
}
function Page2({ entries }) {
	const summary = summarizeByYear(entries);
	return /* @__PURE__ */ jsx(RisetPage, {
		crumbs: [{
			label: "Penelitian",
			href: "/penelitian"
		}, { label: "Unggulan" }],
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Skema",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "unggulan"
			}),
			" ",
			"penelitian program studi."
		] }),
		lead: "Skema unggulan dengan target output strategis dan kontribusi ke program studi.",
		entries,
		summary,
		trendData: trendFromSummary(summary),
		trendTitle: "Tren Penelitian Unggulan",
		trendSubtitle: "Jumlah judul penelitian unggulan per tahun",
		unitLabel: "judul penelitian",
		tableTitle: "Daftar Penelitian Unggulan",
		tableNote: "Judul, tim peneliti, dan nominal pendanaan skema penelitian unggulan. Gunakan filter tahun untuk melihat jumlah dan nominal pada tahun tertentu."
	});
}
function Page3({ entries }) {
	const summary = summarizeByYear(entries);
	return /* @__PURE__ */ jsx(RisetPage, {
		crumbs: [{
			label: "PkM",
			href: "/pkm"
		}, { label: "Internal" }],
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"PkM dari",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "DIPA"
			}),
			" ",
			"internal Politeknik."
		] }),
		lead: "Skema pengabdian masyarakat yang didanai dari DIPA Politeknik Negeri Madiun.",
		entries,
		summary,
		trendData: trendFromSummary(summary),
		trendTitle: "Tren PkM Internal",
		trendSubtitle: "Jumlah judul pengabdian kompetitif internal per tahun",
		unitLabel: "judul pengabdian",
		tableTitle: "Daftar PkM Internal",
		tableNote: "Judul, tim pelaksana, dan nominal pendanaan pengabdian kompetitif internal. Gunakan filter tahun untuk melihat jumlah dan nominal pada tahun tertentu."
	});
}
function Page4({ entries }) {
	const summary = summarizeByYear(entries);
	return /* @__PURE__ */ jsx(RisetPage, {
		crumbs: [{
			label: "PkM",
			href: "/pkm"
		}, { label: "Eksternal" }],
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Pendanaan PkM di luar",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "kampus"
			}),
			"."
		] }),
		lead: "Pendanaan pengabdian masyarakat dari BIMA dan mitra eksternal lainnya.",
		entries,
		summary,
		trendData: trendFromSummary(summary),
		trendTitle: "Tren PkM Eksternal",
		trendSubtitle: "Jumlah judul pengabdian berpendanaan eksternal per tahun",
		unitLabel: "judul pengabdian",
		tableTitle: "Daftar PkM Eksternal",
		tableNote: "Judul, tim pelaksana, dan nominal pendanaan pengabdian dari sumber eksternal. Gunakan filter tahun untuk melihat jumlah dan nominal pada tahun tertentu."
	});
}
function Page5({ entries }) {
	const summary = summarizeByYear(entries);
	return /* @__PURE__ */ jsx(RisetPage, {
		crumbs: [{
			label: "PkM",
			href: "/pkm"
		}, { label: "Unggulan" }],
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "Unggulan"
			}),
			" ",
			"untuk PkM berdampak strategis."
		] }),
		lead: "Skema unggulan untuk pengabdian dengan dampak strategis dan berkelanjutan.",
		entries,
		summary,
		trendData: trendFromSummary(summary),
		trendTitle: "Tren PkM Unggulan",
		trendSubtitle: "Jumlah judul pengabdian unggulan per tahun",
		unitLabel: "judul pengabdian",
		tableTitle: "Daftar PkM Unggulan",
		tableNote: "Judul, tim pelaksana, dan nominal pendanaan skema pengabdian unggulan. Gunakan filter tahun untuk melihat jumlah dan nominal pada tahun tertentu."
	});
}
var pages = {
	"penelitian-internal": Page0,
	"penelitian-eksternal": Page1,
	"penelitian-unggulan": Page2,
	"pkm-internal": Page3,
	"pkm-eksternal": Page4,
	"pkm-unggulan": Page5
};
function Show({ category, entries, label }) {
	const Page = pages[category];
	return /* @__PURE__ */ jsx(SiteLayout, { children: /* @__PURE__ */ jsx(Page, { entries }) });
}
//#endregion
export { Show as default };

//# sourceMappingURL=Show-BcS4j-F_.js.map