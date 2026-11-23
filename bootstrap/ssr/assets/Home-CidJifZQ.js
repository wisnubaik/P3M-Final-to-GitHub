import { t as cn } from "./cn-S1miKZq8.js";
import { t as SiteLayout } from "./SiteLayout-lFU5jqVk.js";
import { n as SiteLink, t as SectionHead } from "./SectionHead-DPokvpFe.js";
import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as Reveal } from "./Reveal-BoF9AeBE.js";
import { n as StaggerItem, t as StaggerContainer } from "./RevealStagger-CL-Ahaxk.js";
import { Link } from "@inertiajs/react";
import { useState } from "react";
import { Award, BookOpen, FileText, Star, Users, Wallet } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { motion } from "framer-motion";
//#region resources/js/components/ui/MotionLink.tsx
var MotionLink = motion.create(SiteLink);
//#endregion
//#region resources/js/components/ui/Hero.tsx
var DEFAULT_PROPS = {
	badge: "P3M · Politeknik Negeri Madiun",
	titleText: "Pusat Penelitian dan Pengabdian kepada Masyarakat",
	titleItalicWord: "Masyarakat",
	lead: "Pusat Penelitian dan Pengabdian Kepada Masyarakat Politeknik Negeri Madiun mendorong riset terapan, hilirisasi, dan kolaborasi industri yang berdampak nyata bagi masyarakat dan dunia kerja.",
	ctaPrimaryLabel: "Buka panduan 2026",
	ctaPrimaryHref: "/layanan/panduan",
	ctaSecondaryLabel: "Lihat pengumuman",
	ctaSecondaryHref: "/informasi/pengumuman"
};
var containerVariants = {
	hidden: {},
	visible: { transition: {
		staggerChildren: .08,
		delayChildren: .3
	} }
};
var fadeUp = {
	hidden: {
		opacity: 0,
		y: 24
	},
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			type: "spring",
			stiffness: 80,
			damping: 16
		}
	}
};
var illustrationVariants = {
	hidden: {
		opacity: 0,
		x: 60,
		scale: .92
	},
	visible: {
		opacity: 1,
		x: 0,
		scale: 1,
		transition: {
			type: "spring",
			stiffness: 60,
			damping: 18,
			delay: .5
		}
	}
};
function Hero(props = {}) {
	const p = {
		...DEFAULT_PROPS,
		...props
	};
	return /* @__PURE__ */ jsxs("section", {
		className: "relative data-bloom text-white py-20 md:py-28 lg:py-36 overflow-hidden",
		children: [/* @__PURE__ */ jsx("div", {
			"aria-hidden": true,
			className: "absolute inset-0",
			style: { background: "linear-gradient(180deg, rgba(11,36,71,0.15) 0%, rgba(11,36,71,0.6) 100%)" }
		}), /* @__PURE__ */ jsx("div", {
			className: "relative max-w-[1280px] mx-auto px-5 md:px-14",
			children: /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center",
				children: [/* @__PURE__ */ jsxs(motion.div, {
					initial: "hidden",
					animate: "visible",
					variants: containerVariants,
					className: "max-w-2xl",
					children: [
						/* @__PURE__ */ jsx(motion.p, {
							variants: fadeUp,
							className: "text-sm font-semibold uppercase tracking-[0.18em] text-white/75 mb-6",
							children: p.badge
						}),
						/* @__PURE__ */ jsx(motion.h1, {
							variants: fadeUp,
							className: "font-display text-4xl md:text-6xl lg:text-7xl xl:text-[88px] font-bold leading-[1.02] tracking-[-0.025em] mb-7 max-w-4xl text-white",
							children: p.titleText
						}),
						/* @__PURE__ */ jsx(motion.p, {
							variants: fadeUp,
							className: "text-base md:text-lg leading-[1.5] text-white/90 max-w-[560px] mb-9 tracking-[-0.0125em]",
							children: p.lead
						}),
						/* @__PURE__ */ jsxs(motion.div, {
							variants: fadeUp,
							className: "flex flex-wrap gap-3",
							children: [/* @__PURE__ */ jsxs(MotionLink, {
								href: p.ctaPrimaryHref,
								whileHover: {
									y: -3,
									boxShadow: "0 10px 24px rgba(0,0,0,0.18)"
								},
								whileTap: { y: 0 },
								transition: {
									type: "spring",
									stiffness: 400,
									damping: 22
								},
								className: "inline-flex items-center gap-2 bg-black text-white font-semibold text-[16px] px-4 py-3 rounded-none",
								children: [
									p.ctaPrimaryLabel,
									" ",
									/* @__PURE__ */ jsx("span", { children: "→" })
								]
							}), /* @__PURE__ */ jsx(MotionLink, {
								href: p.ctaSecondaryHref,
								whileHover: {
									y: -3,
									boxShadow: "0 10px 24px rgba(0,0,0,0.12)"
								},
								whileTap: { y: 0 },
								transition: {
									type: "spring",
									stiffness: 400,
									damping: 22
								},
								className: "inline-flex items-center gap-2 bg-white text-[var(--color-absolute-zero)] font-semibold text-[16px] px-4 py-3 rounded-none",
								children: p.ctaSecondaryLabel
							})]
						})
					]
				}), /* @__PURE__ */ jsx(motion.div, {
					initial: "hidden",
					animate: "visible",
					variants: illustrationVariants,
					className: "hidden lg:flex items-center justify-center",
					children: /* @__PURE__ */ jsx("div", {
						className: "w-[500px] xl:w-[580px]",
						children: /* @__PURE__ */ jsx("img", {
							src: "/business-team.svg",
							alt: "Tim riset dan pengabdian P3M PNM",
							width: 580,
							height: 500,
							className: "w-full h-auto"
						})
					})
				})]
			})
		})]
	});
}
//#endregion
//#region resources/js/components/ui/Tag.tsx
var styles = {
	navy: "bg-[var(--color-absolute-zero)] text-white",
	gold: "bg-[var(--color-gold-600)] text-white",
	teal: "bg-[var(--color-teal-600)] text-white",
	rose: "bg-[var(--color-rose-600)] text-white",
	leaf: "bg-[var(--color-api-success-green)] text-white",
	violet: "bg-[var(--color-violet-600)] text-white"
};
function Tag({ variant = "navy", children }) {
	return /* @__PURE__ */ jsx("span", {
		className: cn("tabular-nums text-[10px] font-bold tracking-wider  px-2.5 py-0.5 rounded-full whitespace-nowrap", styles[variant]),
		children
	});
}
//#endregion
//#region resources/js/components/ui/HomeCards.tsx
function WinnerItem({ name, skema, tag, tagVariant }) {
	return /* @__PURE__ */ jsxs(motion.div, {
		whileHover: {
			x: 4,
			backgroundColor: "var(--color-whisper-white)"
		},
		transition: {
			type: "spring",
			stiffness: 400,
			damping: 25
		},
		className: "flex justify-between items-center px-4 py-3 cursor-pointer border-b border-[var(--color-outline-gray)] last:border-b-0",
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
			className: "text-[15px] font-semibold text-[var(--color-absolute-zero)] tracking-[-0.0125em]",
			children: name
		}), /* @__PURE__ */ jsx("div", {
			className: "text-[12px] text-[var(--color-graphite)] mt-0.5",
			children: skema
		})] }), /* @__PURE__ */ jsx(Tag, {
			variant: tagVariant,
			children: tag
		})]
	});
}
function AgendaItem({ status, title, accentColor = "var(--color-cosmic-candy)" }) {
	return /* @__PURE__ */ jsxs(motion.div, {
		whileHover: { x: 4 },
		transition: {
			type: "spring",
			stiffness: 400,
			damping: 25
		},
		className: "p-4 bg-[var(--color-whisper-white)] border-l-[3px]",
		style: { borderLeftColor: accentColor },
		children: [/* @__PURE__ */ jsx("div", {
			className: "tabular-nums text-[10px] font-bold  tracking-wider mb-1",
			style: { color: accentColor },
			children: status
		}), /* @__PURE__ */ jsx("div", {
			className: "text-[14px] font-semibold text-[var(--color-absolute-zero)] leading-snug tracking-[-0.0125em]",
			children: title
		})]
	});
}
//#endregion
//#region resources/js/components/ui/WinnerPagination.tsx
function WinnerPagination({ groups }) {
	const [page, setPage] = useState(0);
	const visibleGroups = groups.filter((group) => group.items.length > 0);
	const currentPage = Math.min(page, Math.max(0, visibleGroups.length - 1));
	const group = visibleGroups[currentPage];
	if (!group) return /* @__PURE__ */ jsx("p", {
		className: "text-sm text-[var(--color-graphite)]",
		children: "Belum ada pemenang hibah yang dipublikasikan."
	});
	const tagVariant = group.category === "Penelitian" ? "navy" : group.category.startsWith("PkM") ? "rose" : "leaf";
	const buttonClass = "border border-[var(--color-outline-gray)] px-3 py-2 text-sm font-semibold hover:bg-[var(--color-whisper-white)] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-40 disabled:cursor-not-allowed";
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
		id: "winner-category-content",
		role: "region",
		"aria-labelledby": "winner-category-title",
		"aria-live": "polite",
		"aria-atomic": "true",
		children: [/* @__PURE__ */ jsx("h4", {
			id: "winner-category-title",
			className: "text-sm font-semibold text-[var(--color-graphite)] mb-2",
			children: group.category
		}), /* @__PURE__ */ jsx("div", {
			className: "flex flex-col gap-1",
			children: group.items.map((winner, index) => /* @__PURE__ */ jsx(WinnerItem, {
				name: winner.name,
				skema: winner.skema,
				tag: winner.tag,
				tagVariant
			}, `${group.category}-${winner.name}-${index}`))
		})]
	}), visibleGroups.length > 1 && /* @__PURE__ */ jsxs("nav", {
		"aria-label": "Halaman kategori pemenang hibah",
		className: "mt-5 pt-4 border-t border-[var(--color-outline-gray)] flex flex-wrap items-center justify-between gap-3",
		children: [
			/* @__PURE__ */ jsx("button", {
				type: "button",
				"aria-controls": "winner-category-content",
				className: buttonClass,
				disabled: currentPage === 0,
				onClick: () => setPage(currentPage - 1),
				children: "Sebelumnya"
			}),
			/* @__PURE__ */ jsxs("span", {
				className: "text-xs tabular-nums text-[var(--color-graphite)]",
				children: [
					"Kategori ",
					currentPage + 1,
					" dari ",
					visibleGroups.length
				]
			}),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				"aria-label": "Next: kategori berikutnya",
				"aria-controls": "winner-category-content",
				className: buttonClass,
				disabled: currentPage === visibleGroups.length - 1,
				onClick: () => setPage(currentPage + 1),
				children: "Next →"
			})
		]
	})] });
}
//#endregion
//#region resources/js/components/ui/QuickAccessCard.tsx
var accentMap = {
	navy: {
		dot: "var(--color-blackhole)",
		bg: "var(--color-blackhole)",
		fg: "#ffffff"
	},
	gold: {
		dot: "var(--color-gold-600)",
		bg: "var(--color-gold-600)",
		fg: "#ffffff"
	},
	leaf: {
		dot: "var(--color-leaf-600)",
		bg: "var(--color-leaf-600)",
		fg: "#ffffff"
	},
	violet: {
		dot: "var(--color-violet-600)",
		bg: "var(--color-violet-600)",
		fg: "#ffffff"
	}
};
function QuickAccessCard({ href, icon, title, meta, accent = "navy" }) {
	const colors = accentMap[accent];
	return /* @__PURE__ */ jsxs("a", {
		href,
		className: "block relative bg-white p-5 border border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)] transition-colors overflow-hidden group",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "absolute top-0 left-0 right-0 h-1",
				style: { background: colors.dot }
			}),
			/* @__PURE__ */ jsx("div", {
				className: "w-10 h-10 grid place-items-center mb-5",
				style: {
					background: colors.bg,
					color: colors.fg
				},
				children: icon
			}),
			/* @__PURE__ */ jsx("div", {
				className: "font-display text-[16px] font-semibold text-[var(--color-absolute-zero)] tracking-[-0.025em] mb-1.5",
				children: title
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-1.5 tabular-nums text-[11px] text-[var(--color-graphite)]",
				children: [/* @__PURE__ */ jsx("span", { className: "w-1 h-1 rounded-full bg-[var(--color-graphite)]" }), meta]
			}),
			/* @__PURE__ */ jsx("span", {
				className: "absolute bottom-5 right-5 text-sm text-[var(--color-absolute-zero)]",
				"aria-hidden": "true",
				children: "→"
			})
		]
	});
}
//#endregion
//#region resources/js/components/ui/quick-access-icons.tsx
var ICON_MAP = {
	FileText: /* @__PURE__ */ jsx(FileText, { size: 22 }),
	BookOpen: /* @__PURE__ */ jsx(BookOpen, { size: 22 }),
	Wallet: /* @__PURE__ */ jsx(Wallet, { size: 22 }),
	Star: /* @__PURE__ */ jsx(Star, { size: 22 }),
	Users: /* @__PURE__ */ jsx(Users, { size: 22 }),
	Award: /* @__PURE__ */ jsx(Award, { size: 22 })
};
/**
* Ambil elemen ikon Lucide dari nama string (dipakai buat data dari DB), * fallback ke FileText. Sengaja BUKAN di file "use client", dipanggil
* dari Server Component (app/(site)/page.tsx), dan fungsi biasa (bukan
* komponen) yang diimpor dari modul "use client" tidak bisa dipanggil
* langsung dari server.
*/
function getQuickAccessIcon(name) {
	return ICON_MAP[name] ?? ICON_MAP.FileText;
}
//#endregion
//#region resources/js/components/ui/Marquee.tsx
function Marquee({ items }) {
	return /* @__PURE__ */ jsx("div", {
		className: "bg-[var(--color-blackhole)] py-6 overflow-hidden border-y border-white/10 group",
		children: /* @__PURE__ */ jsx(motion.div, {
			animate: { x: ["0%", "-50%"] },
			transition: {
				duration: 30,
				ease: "linear",
				repeat: Infinity
			},
			className: "flex gap-12 whitespace-nowrap w-max group-hover:[animation-play-state:paused]",
			children: [...items, ...items].map((item, i) => /* @__PURE__ */ jsxs("span", {
				className: "inline-flex items-center gap-3 font-display text-lg font-semibold tracking-[-0.025em] text-[var(--color-alabaster)]",
				children: [item, /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-[var(--color-cosmic-candy)]" })]
			}, i))
		})
	});
}
//#endregion
//#region resources/js/Pages/Home.tsx
function Home({ hero, quickAccess = [], marqueeItems = [], winnersGrouped = {}, tautanPengusulan = [], rekapBatch1Penelitian = [], rekapBatch1Pkm = [], rekapBatch2Penelitian = [], rekapBatch2Pkm = [], diterimaBatch2 = [], pendanaan = [], agenda = [], prodi = [] }) {
	const sum = (rows) => rows.reduce((a, r) => a + r.value, 0);
	return /* @__PURE__ */ jsx(SiteLayout, { children: /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx(Hero, { ...hero }),
		tautanPengusulan.length > 0 && /* @__PURE__ */ jsx("div", {
			className: "max-w-[1280px] mx-auto px-5 md:px-14 mt-6",
			children: /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("section", {
				"aria-labelledby": "pengusulan-dibuka",
				className: "bg-white border border-[var(--color-outline-gray)] border-l-4 border-l-[var(--color-absolute-zero)] px-6 py-5 md:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					id: "pengusulan-dibuka",
					className: "font-display text-lg font-bold text-[var(--color-absolute-zero)]",
					children: "Pengusulan proposal sedang dibuka"
				}), /* @__PURE__ */ jsxs("p", {
					className: "text-sm text-[var(--color-graphite)] mt-1",
					children: [
						"Ketentuan dan jadwal lengkap ada di",
						" ",
						/* @__PURE__ */ jsx(Link, {
							href: "/informasi/pengumuman",
							className: "font-semibold text-[var(--color-absolute-zero)] underline underline-offset-2 hover:text-[var(--color-cosmic-candy)]",
							children: "Pengumuman"
						}),
						" ",
						"dan",
						" ",
						/* @__PURE__ */ jsx(Link, {
							href: "/layanan/panduan",
							className: "font-semibold text-[var(--color-absolute-zero)] underline underline-offset-2 hover:text-[var(--color-cosmic-candy)]",
							children: "Panduan"
						}),
						"."
					]
				})] }), /* @__PURE__ */ jsx("div", {
					className: "flex flex-wrap gap-2",
					children: tautanPengusulan.map((t) => /* @__PURE__ */ jsxs("a", {
						href: t.href,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-2 border border-[var(--color-absolute-zero)] bg-[var(--color-absolute-zero)] text-white text-[13px] font-semibold px-4 py-2 hover:bg-black hover:border-black transition-colors",
						children: [
							t.label,
							/* @__PURE__ */ jsx("span", {
								"aria-hidden": "true",
								children: "↗"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "sr-only",
								children: "(membuka tab baru)"
							})
						]
					}, t.href + t.label))
				})]
			}) })
		}),
		/* @__PURE__ */ jsxs(Section, { children: [/* @__PURE__ */ jsx(SectionHead, {
			eyebrow: "Akses cepat",
			title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
				"Paling sering",
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-500)]",
					children: "dicari"
				}),
				"."
			] }),
			lead: "Renstra, panduan, dan format pelaporan keuangan terbaru. satu klik dari halaman utama.",
			link: {
				label: "Dokumen lengkap",
				href: "/repository"
			}
		}), /* @__PURE__ */ jsx(StaggerContainer, {
			className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
			children: quickAccess.map((q, i) => /* @__PURE__ */ jsx(StaggerItem, { children: /* @__PURE__ */ jsx(QuickAccessCard, {
				href: q.href,
				icon: getQuickAccessIcon(q.iconName),
				title: q.title,
				meta: q.meta,
				accent: [
					"navy",
					"gold",
					"leaf",
					"violet"
				][i % 4]
			}) }, q.href + q.title))
		})] }),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [/* @__PURE__ */ jsx(SectionHead, {
				eyebrow: "Highlight 2026",
				title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
					"Penerima hibah",
					" ",
					/* @__PURE__ */ jsx("em", {
						className: "font-serif italic font-normal text-[var(--color-gold-500)]",
						children: "BIMA"
					}),
					" ",
					"dan Hilirisasi 2026"
				] })
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8",
				children: [/* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", {
					className: "bg-white border border-[var(--color-outline-gray)] rounded-none p-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex justify-between items-center mb-5 pb-5 border-b border-[var(--color-outline-gray)]",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "font-display text-lg font-semibold text-[var(--color-absolute-zero)] tracking-[-0.025em]",
							children: "Pemenang BIMA dan Hilirisasi 2026"
						}), /* @__PURE__ */ jsx(Link, {
							href: "/penelitian/eksternal",
							className: "text-sm font-semibold text-[var(--color-absolute-zero)] hover:text-[var(--color-cosmic-candy)]",
							children: "Lihat semua →"
						})]
					}), /* @__PURE__ */ jsx(WinnerPagination, { groups: Object.entries(winnersGrouped).map(([category, items]) => ({
						category,
						items
					})) })]
				}) }), /* @__PURE__ */ jsx(Reveal, {
					delay: .1,
					children: /* @__PURE__ */ jsxs("div", {
						className: "bg-white border border-[var(--color-outline-gray)] rounded-none p-6",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex justify-between items-center mb-5 pb-5 border-b border-[var(--color-outline-gray)]",
							children: [/* @__PURE__ */ jsx("h3", {
								className: "font-display text-lg font-semibold text-[var(--color-absolute-zero)] tracking-[-0.025em]",
								children: "Agenda berjalan"
							}), /* @__PURE__ */ jsx(Link, {
								href: "/informasi/kegiatan",
								className: "text-sm font-semibold text-[var(--color-absolute-zero)] hover:text-[var(--color-cosmic-candy)]",
								children: "Kegiatan →"
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex flex-col gap-3",
							children: [agenda.map((item) => /* @__PURE__ */ jsx(AgendaItem, {
								status: "Agenda berjalan 2026",
								title: item.text
							}, item.id)), agenda.length === 0 && /* @__PURE__ */ jsx("p", {
								className: "text-sm text-[var(--color-graphite)]",
								children: "Belum ada agenda yang dipublikasikan."
							})]
						})]
					})
				})]
			})]
		}),
		/* @__PURE__ */ jsxs(Section, {
			variant: "soft",
			children: [
				/* @__PURE__ */ jsx(SectionHead, {
					eyebrow: "Proposal masuk 2026",
					title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
						"Berapa",
						" ",
						/* @__PURE__ */ jsx("em", {
							className: "font-serif italic font-normal text-[var(--color-gold-500)]",
							children: "proposal masuk"
						}),
						" ",
						"sejauh ini?"
					] }),
					lead: "Jumlah judul proposal Batch I yang tercatat, dipecah per kategori pengusul."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 md:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "bg-white border border-[var(--color-outline-gray)] rounded-none p-6 md:p-8",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-baseline justify-between mb-5 pb-4 border-b border-[var(--color-outline-gray)]",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-display text-lg font-bold text-[var(--color-absolute-zero)]",
								children: "Penelitian Internal"
							}), /* @__PURE__ */ jsx("span", {
								className: "font-display text-3xl font-bold text-[var(--color-absolute-zero)]",
								children: sum(rekapBatch1Penelitian)
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "flex flex-col gap-2.5 text-sm",
							children: rekapBatch1Penelitian.map(({ label, value }) => /* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-[var(--color-graphite)]",
								children: [/* @__PURE__ */ jsx("span", { children: label }), /* @__PURE__ */ jsx("span", {
									className: "tabular-nums text-[var(--color-absolute-zero)] font-semibold",
									children: value
								})]
							}, label))
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "bg-white border border-[var(--color-outline-gray)] rounded-none p-6 md:p-8",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-baseline justify-between mb-5 pb-4 border-b border-[var(--color-outline-gray)]",
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-display text-lg font-bold text-[var(--color-absolute-zero)]",
								children: "PkM Internal"
							}), /* @__PURE__ */ jsx("span", {
								className: "font-display text-3xl font-bold text-[var(--color-absolute-zero)]",
								children: sum(rekapBatch1Pkm)
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "flex flex-col gap-2.5 text-sm",
							children: rekapBatch1Pkm.map(({ label, value }) => /* @__PURE__ */ jsxs("div", {
								className: "flex justify-between text-[var(--color-graphite)]",
								children: [/* @__PURE__ */ jsx("span", { children: label }), /* @__PURE__ */ jsx("span", {
									className: "tabular-nums text-[var(--color-absolute-zero)] font-semibold",
									children: value
								})]
							}, label))
						})]
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3",
					children: pendanaan.map((d) => /* @__PURE__ */ jsxs("div", {
						className: "bg-white border border-[var(--color-outline-gray)] px-5 py-4 flex items-baseline justify-between gap-4",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "text-[14px] text-[var(--color-graphite)] leading-snug",
							children: [
								"Didanai ",
								d.label,
								" 2026"
							]
						}), /* @__PURE__ */ jsx("span", {
							className: "font-display text-[26px] font-bold tabular-nums text-[var(--color-absolute-zero)] leading-none",
							children: d.value
						})]
					}, d.label))
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-10 pt-8 border-t border-[var(--color-outline-gray)]",
					children: [/* @__PURE__ */ jsx("div", {
						className: "flex items-baseline justify-between mb-5",
						children: /* @__PURE__ */ jsx("h3", {
							className: "font-display text-lg font-bold text-[var(--color-absolute-zero)]",
							children: "Proposal PPM Batch II"
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 md:grid-cols-3 gap-6",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white border border-[var(--color-outline-gray)] rounded-none p-6",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-baseline justify-between mb-4 pb-3 border-b border-[var(--color-outline-gray)]",
									children: [/* @__PURE__ */ jsx("span", {
										className: "font-semibold text-[var(--color-absolute-zero)]",
										children: "Penelitian"
									}), /* @__PURE__ */ jsx("span", {
										className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)]",
										children: sum(rekapBatch2Penelitian)
									})]
								}), /* @__PURE__ */ jsx("div", {
									className: "flex flex-col gap-2 text-sm text-[var(--color-graphite)]",
									children: rekapBatch2Penelitian.map(({ label, value }) => /* @__PURE__ */ jsxs("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ jsx("span", { children: label }), /* @__PURE__ */ jsx("span", {
											className: "tabular-nums text-[var(--color-absolute-zero)] font-semibold",
											children: value
										})]
									}, label))
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-white border border-[var(--color-outline-gray)] rounded-none p-6",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-baseline justify-between mb-4 pb-3 border-b border-[var(--color-outline-gray)]",
									children: [/* @__PURE__ */ jsx("span", {
										className: "font-semibold text-[var(--color-absolute-zero)]",
										children: "PkM"
									}), /* @__PURE__ */ jsx("span", {
										className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)]",
										children: sum(rekapBatch2Pkm)
									})]
								}), /* @__PURE__ */ jsx("div", {
									className: "flex flex-col gap-2 text-sm text-[var(--color-graphite)]",
									children: rekapBatch2Pkm.map(({ label, value }) => /* @__PURE__ */ jsxs("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ jsx("span", { children: label }), /* @__PURE__ */ jsx("span", {
											className: "tabular-nums text-[var(--color-absolute-zero)] font-semibold",
											children: value
										})]
									}, label))
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "bg-[var(--color-blackhole)] text-white rounded-none p-6",
								children: [/* @__PURE__ */ jsx("div", {
									className: "tabular-nums text-[10px] font-bold  tracking-wider text-white/60 mb-3",
									children: "Diterima Batch II"
								}), /* @__PURE__ */ jsx("div", {
									className: "flex flex-col gap-2 text-sm",
									children: diterimaBatch2.map(({ label, value }) => /* @__PURE__ */ jsxs("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ jsx("span", { children: label }), /* @__PURE__ */ jsxs("span", {
											className: "tabular-nums font-bold",
											children: [value, " judul"]
										})]
									}, label))
								})]
							})
						]
					})]
				})
			]
		}),
		/* @__PURE__ */ jsx(Marquee, { items: marqueeItems }),
		/* @__PURE__ */ jsxs(Section, { children: [/* @__PURE__ */ jsx(SectionHead, {
			eyebrow: "Kolaborasi program studi",
			title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
				prodi.length,
				" ",
				/* @__PURE__ */ jsx("em", {
					className: "font-serif italic font-normal text-[var(--color-gold-500)]",
					children: "program studi"
				}),
				", satu riset."
			] })
		}), /* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-[var(--color-outline-gray)] border border-[var(--color-outline-gray)]",
			children: prodi.filter((item) => item.href).map((item) => /* @__PURE__ */ jsxs("a", {
				href: item.href,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "group bg-white p-5 flex items-center justify-between gap-3 hover:bg-[var(--color-whisper-white)] transition-colors",
				children: [/* @__PURE__ */ jsx("span", {
					className: "text-sm font-medium text-[var(--color-absolute-zero)] tracking-[-0.35px]",
					children: item.name
				}), /* @__PURE__ */ jsx("span", {
					className: "text-[var(--color-absolute-zero)] opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0",
					children: "→"
				})]
			}, item.id))
		})] }),
		/* @__PURE__ */ jsx(Section, {
			variant: "navy",
			children: /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", {
				className: "text-center max-w-[820px] mx-auto",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "inline-flex items-center gap-2 tabular-nums text-[11px] font-bold  tracking-[0.04em] text-[var(--color-cosmic-candy)] mb-3",
						children: "Mulai langkah pertama"
					}),
					/* @__PURE__ */ jsxs("h2", {
						className: "font-display text-4xl md:text-5xl lg:text-[72px] font-bold tracking-[-0.025em] leading-[1.05] mb-5 text-white",
						children: [
							"Punya",
							" ",
							/* @__PURE__ */ jsx("em", {
								className: "font-serif italic font-normal data-bloom-text",
								children: "ide riset"
							}),
							" ",
							"berikutnya?"
						]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-base md:text-[17px] text-white/80 leading-[1.5] mb-8 tracking-[-0.4px]",
						children: "Pelajari panduan terbaru, lengkapi dokumen administratif, dan submit usulan Anda melalui kanal yang tersedia."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "inline-flex flex-wrap gap-3 justify-center",
						children: [/* @__PURE__ */ jsxs(MotionLink, {
							href: "/layanan/panduan",
							whileHover: {
								y: -3,
								boxShadow: "0 10px 24px rgba(0,0,0,0.2)"
							},
							whileTap: { y: 0 },
							transition: {
								type: "spring",
								stiffness: 400,
								damping: 22
							},
							className: "inline-flex items-center gap-2 bg-white text-[var(--color-absolute-zero)] font-semibold text-[16px] px-4 py-3 rounded-none",
							children: ["Lihat panduan ", /* @__PURE__ */ jsx("span", { children: "→" })]
						}), /* @__PURE__ */ jsx(MotionLink, {
							href: "/hubungi",
							whileHover: {
								y: -3,
								borderColor: "rgba(255,255,255,1)",
								backgroundColor: "rgba(255,255,255,0.1)"
							},
							whileTap: { y: 0 },
							transition: {
								type: "spring",
								stiffness: 400,
								damping: 22
							},
							className: "inline-flex items-center gap-2 bg-transparent text-white border border-white/30 font-semibold text-[16px] px-4 py-3 rounded-none",
							children: "Hubungi tim P3M"
						})]
					})
				]
			}) })
		})
	] }) });
}
//#endregion
export { Home as default };

//# sourceMappingURL=Home-CidJifZQ.js.map