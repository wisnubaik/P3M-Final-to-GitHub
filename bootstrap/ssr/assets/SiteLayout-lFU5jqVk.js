import { t as NAV } from "./nav-config-IwlQODy6.js";
import { t as cn } from "./cn-S1miKZq8.js";
import { Head, Link, usePage } from "@inertiajs/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { AnimatePresence, animate, motion, useMotionValue, useSpring } from "framer-motion";
import Lenis from "lenis";
//#region resources/js/components/layout/TopBar.tsx
function TopBar() {
	const { site: settings } = usePage().props;
	const email = settings?.email ?? "p3m@pnm.ac.id";
	const phone = settings?.phone ?? "(0351) 452970";
	const instagram = settings?.instagram ?? "@p3m_pnm";
	return /* @__PURE__ */ jsx("div", {
		className: "bg-[var(--color-blackhole)] text-white/80 text-[13px]",
		children: /* @__PURE__ */ jsx("div", {
			className: "max-w-[1280px] mx-auto px-5 md:px-14 py-2 flex flex-wrap items-center justify-end gap-4",
			children: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-x-5 gap-y-1",
				children: [
					/* @__PURE__ */ jsx("a", {
						href: `mailto:${email}`,
						className: "hover:text-white transition-colors",
						children: email
					}),
					/* @__PURE__ */ jsx("a", {
						href: `tel:${phone.replace(/[^\d+]/g, "")}`,
						className: "hover:text-white transition-colors",
						children: phone
					}),
					/* @__PURE__ */ jsx("a", {
						href: `https://instagram.com/${instagram.replace(/^@/, "")}`,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "hover:text-white transition-colors",
						children: instagram
					})
				]
			})
		})
	});
}
//#endregion
//#region resources/js/components/layout/Navbar.tsx
var useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
var dropdownVariants = {
	hidden: {
		opacity: 0,
		y: -10,
		scale: .96
	},
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: {
			type: "spring",
			stiffness: 400,
			damping: 28,
			staggerChildren: .04,
			delayChildren: .05
		}
	},
	exit: {
		opacity: 0,
		y: -8,
		scale: .96,
		transition: { duration: .15 }
	}
};
var itemVariants = {
	hidden: {
		opacity: 0,
		x: -8
	},
	visible: {
		opacity: 1,
		x: 0,
		transition: {
			type: "spring",
			stiffness: 500,
			damping: 30
		}
	}
};
var mobilePanelVariants = {
	closed: {
		x: "100%",
		transition: {
			type: "spring",
			damping: 30,
			stiffness: 300
		}
	},
	open: {
		x: 0,
		transition: {
			type: "spring",
			damping: 30,
			stiffness: 300,
			staggerChildren: .04,
			delayChildren: .1
		}
	}
};
var mobileItemVariants = {
	closed: {
		opacity: 0,
		x: 20
	},
	open: {
		opacity: 1,
		x: 0
	}
};
function Navbar({ logoUrl }) {
	const pathname = usePage().url;
	const [scrolled, setScrolled] = useState(false);
	const [openDropdown, setOpenDropdown] = useState(null);
	const [mobileOpen, setMobileOpen] = useState(false);
	const menuRef = useRef(null);
	const itemRefs = useRef({});
	const [indicator, setIndicator] = useState({
		x: 0,
		width: 0,
		opacity: 0
	});
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		window.addEventListener("scroll", onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	useEffect(() => {
		document.body.style.overflow = mobileOpen ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [mobileOpen]);
	useEffect(() => {
		const LG_BREAKPOINT = 1024;
		const onResize = () => {
			if (window.innerWidth >= LG_BREAKPOINT) setMobileOpen(false);
		};
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);
	useEffect(() => {
		if (!mobileOpen) return;
		const onKey = (e) => {
			if (e.key === "Escape") setMobileOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [mobileOpen]);
	const isActive = (item) => {
		if (!item.href && !item.children) return false;
		if (item.href === "/" && pathname === "/") return true;
		if (item.href && item.href !== "/" && pathname.startsWith(item.href)) return true;
		if (item.children) return item.children.some((c) => pathname.startsWith(c.href));
		return false;
	};
	useIsoLayoutEffect(() => {
		const update = () => {
			const activeItem = NAV.find((item) => isActive(item));
			if (!activeItem || !menuRef.current) {
				setIndicator((prev) => ({
					...prev,
					opacity: 0
				}));
				return;
			}
			const el = itemRefs.current[activeItem.label];
			if (!el) {
				setIndicator((prev) => ({
					...prev,
					opacity: 0
				}));
				return;
			}
			const elRect = el.getBoundingClientRect();
			const menuRect = menuRef.current.getBoundingClientRect();
			setIndicator({
				x: elRect.left - menuRect.left + elRect.width / 2 - 12,
				width: 24,
				opacity: 1
			});
		};
		update();
		window.addEventListener("resize", update);
		return () => window.removeEventListener("resize", update);
	}, [pathname]);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("nav", {
		className: cn("sticky top-0 z-50 transition-[background,box-shadow] duration-300", scrolled ? "bg-white/95 backdrop-blur-xl border-b border-[var(--color-outline-gray)]" : "bg-white border-b border-[var(--color-outline-gray)]"),
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-[1280px] mx-auto px-5 md:px-14 py-4 flex items-center justify-between gap-6",
			children: [
				/* @__PURE__ */ jsxs(Link, {
					href: "/",
					className: "flex items-center gap-3 text-[var(--color-absolute-zero)] group shrink-0",
					children: [/* @__PURE__ */ jsx(motion.div, {
						whileHover: {
							rotate: -6,
							scale: 1.05
						},
						transition: {
							type: "spring",
							stiffness: 400,
							damping: 12
						},
						className: "relative w-11 h-11 shrink-0",
						children: /* @__PURE__ */ jsx("img", {
							src: logoUrl || "/logo/p3m-pnm.png",
							alt: "Logo P3M PNM",
							className: "w-full h-full object-contain"
						})
					}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
						className: "font-display text-[15px] font-bold leading-tight tracking-[-0.025em]",
						children: "P3M PNM"
					}), /* @__PURE__ */ jsx("div", {
						className: "text-[11px] text-[var(--color-graphite)]",
						children: "Politeknik Negeri Madiun"
					})] })]
				}),
				/* @__PURE__ */ jsxs("div", {
					ref: menuRef,
					className: "hidden lg:flex items-center gap-1 relative",
					children: [/* @__PURE__ */ jsx(motion.span, {
						"aria-hidden": true,
						animate: indicator,
						transition: {
							type: "spring",
							stiffness: 350,
							damping: 32,
							mass: .8
						},
						className: "absolute bottom-0 left-0 h-[2px] bg-[var(--color-cosmic-candy)] pointer-events-none"
					}), NAV.map((item) => /* @__PURE__ */ jsx(NavItemEl, {
						item,
						active: isActive(item),
						openDropdown,
						setOpenDropdown,
						refCallback: (el) => {
							itemRefs.current[item.label] = el;
						}
					}, item.label))]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ jsxs(Link, {
						href: "/hubungi",
						className: "hidden lg:inline-flex items-center gap-2 bg-black text-white font-semibold text-[16px] px-4 py-3 rounded-none hover:bg-[var(--color-absolute-zero)] transition-colors",
						children: ["Hubungi kami", /* @__PURE__ */ jsx("span", { children: "→" })]
					}), /* @__PURE__ */ jsxs("button", {
						onClick: () => setMobileOpen(!mobileOpen),
						className: "lg:hidden w-10 h-10 border border-[var(--color-outline-gray)] flex flex-col items-center justify-center gap-1",
						"aria-label": "Buka menu",
						children: [
							/* @__PURE__ */ jsx(motion.span, {
								animate: mobileOpen ? {
									rotate: 45,
									y: 6
								} : {
									rotate: 0,
									y: 0
								},
								className: "block w-[18px] h-0.5 bg-[var(--color-absolute-zero)]"
							}),
							/* @__PURE__ */ jsx(motion.span, {
								animate: mobileOpen ? { opacity: 0 } : { opacity: 1 },
								className: "block w-[18px] h-0.5 bg-[var(--color-absolute-zero)]"
							}),
							/* @__PURE__ */ jsx(motion.span, {
								animate: mobileOpen ? {
									rotate: -45,
									y: -6
								} : {
									rotate: 0,
									y: 0
								},
								className: "block w-[18px] h-0.5 bg-[var(--color-absolute-zero)]"
							})
						]
					})]
				})
			]
		})
	}), /* @__PURE__ */ jsx(AnimatePresence, { children: mobileOpen && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		onClick: () => setMobileOpen(false),
		className: "fixed inset-0 bg-black/50 z-[150]"
	}), /* @__PURE__ */ jsxs(motion.aside, {
		variants: mobilePanelVariants,
		initial: "closed",
		animate: "open",
		exit: "closed",
		className: "fixed top-0 right-0 h-[100dvh] w-[min(360px,85vw)] bg-white z-[200] pt-20 px-6 pb-6 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] border-l border-[var(--color-outline-gray)]",
		children: [NAV.map((item) => item.children ? /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(motion.div, {
			variants: mobileItemVariants,
			className: "tabular-nums text-[var(--color-graphite)] text-[11px] font-semibold  tracking-wider pt-4 pb-2 border-b border-[var(--color-outline-gray)]",
			children: item.label
		}), item.children.map((c) => /* @__PURE__ */ jsx(motion.div, {
			variants: mobileItemVariants,
			children: /* @__PURE__ */ jsx(Link, {
				href: c.href,
				onClick: () => setMobileOpen(false),
				className: "block text-[var(--color-absolute-zero)] text-[14px] py-3 pl-4 border-b border-[var(--color-outline-gray)] hover:text-[var(--color-cosmic-candy)]",
				children: c.label
			})
		}, c.href))] }, item.label) : /* @__PURE__ */ jsx(motion.div, {
			variants: mobileItemVariants,
			children: /* @__PURE__ */ jsx(Link, {
				href: item.href,
				onClick: () => setMobileOpen(false),
				className: "block text-[var(--color-absolute-zero)] text-[15px] font-medium py-3 border-b border-[var(--color-outline-gray)] hover:text-[var(--color-cosmic-candy)]",
				children: item.label
			})
		}, item.label)), /* @__PURE__ */ jsx(motion.div, {
			variants: mobileItemVariants,
			children: /* @__PURE__ */ jsx(Link, {
				href: "/hubungi",
				onClick: () => setMobileOpen(false),
				className: "block bg-black text-white mt-6 py-3 px-4 font-semibold text-center",
				children: "Hubungi kami →"
			})
		})]
	})] }) })] });
}
function NavItemEl({ item, active, openDropdown, setOpenDropdown, refCallback }) {
	const isOpen = openDropdown === item.label;
	if (!item.children) return /* @__PURE__ */ jsx(Link, {
		ref: refCallback,
		href: item.href,
		className: cn("relative px-4 py-2.5 text-[16px] font-medium transition-colors", active ? "text-[var(--color-cosmic-candy)]" : "text-[var(--color-absolute-zero)] hover:text-[var(--color-cosmic-candy)]"),
		children: item.label
	});
	return /* @__PURE__ */ jsxs("div", {
		ref: refCallback,
		className: "relative",
		onMouseEnter: () => setOpenDropdown(item.label),
		onMouseLeave: () => setOpenDropdown(null),
		children: [/* @__PURE__ */ jsxs("button", {
			className: cn("relative inline-flex items-center gap-1.5 px-4 py-2.5 text-[16px] font-medium transition-colors", active ? "text-[var(--color-cosmic-candy)]" : "text-[var(--color-absolute-zero)] hover:text-[var(--color-cosmic-candy)]"),
			children: [item.label, /* @__PURE__ */ jsx(motion.span, {
				animate: { rotate: isOpen ? 180 : 0 },
				transition: {
					type: "spring",
					stiffness: 400,
					damping: 25
				},
				className: "text-[10px]",
				children: "▾"
			})]
		}), /* @__PURE__ */ jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxs(motion.div, {
			variants: dropdownVariants,
			initial: "hidden",
			animate: "visible",
			exit: "exit",
			style: { originY: 0 },
			className: "absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 min-w-[240px] bg-white border border-[var(--color-outline-gray)] p-2 shadow-[0_4px_24px_rgba(0,0,0,0.06)]",
			children: [/* @__PURE__ */ jsx("div", { className: "absolute -top-3 left-0 right-0 h-3" }), item.children.map((c) => /* @__PURE__ */ jsx(motion.div, {
				variants: itemVariants,
				children: /* @__PURE__ */ jsxs(Link, {
					href: c.href,
					onClick: () => setOpenDropdown(null),
					className: "flex items-center justify-between px-3 py-2.5 text-[14px] font-medium text-[var(--color-absolute-zero)] hover:bg-[var(--color-whisper-white)] hover:text-[var(--color-cosmic-candy)] transition-colors group",
					children: [/* @__PURE__ */ jsx("span", { children: c.label }), /* @__PURE__ */ jsx("span", {
						className: "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all",
						children: "→"
					})]
				})
			}, c.href))]
		}) })]
	});
}
//#endregion
//#region resources/js/components/layout/Footer.tsx
function Footer() {
	const { site: settings } = usePage().props;
	const igHandle = (settings?.instagram ?? "@p3m_pnm").replace(/^@/, "");
	return /* @__PURE__ */ jsx("footer", {
		className: "relative bg-[var(--color-blackhole)] text-white/80 pt-16 pb-8 overflow-hidden",
		children: /* @__PURE__ */ jsxs("div", {
			className: "relative max-w-[1280px] mx-auto px-5 md:px-14",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 pb-12 border-b border-white/10",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "sm:col-span-2 md:col-span-1",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-3 mb-3",
								children: [/* @__PURE__ */ jsx("div", {
									className: "w-9 h-9 data-bloom text-white grid place-items-center font-display font-bold text-[11px]",
									children: "P3M"
								}), /* @__PURE__ */ jsx("h4", {
									className: "font-display text-[24px] font-bold text-white tracking-[-0.025em]",
									children: "P3M PNM"
								})]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-[14px] leading-[1.5] mb-4 max-w-[320px] tracking-[-0.35px]",
								children: "Pusat Penelitian dan Pengabdian Kepada Masyarakat. Mendorong riset terapan, hilirisasi, dan kolaborasi industri di Politeknik Negeri Madiun."
							}),
							/* @__PURE__ */ jsx("div", {
								className: "flex gap-2",
								children: [
									{
										label: "Instagram",
										href: `https://instagram.com/${igHandle}`,
										path: /* @__PURE__ */ jsxs(Fragment$1, { children: [
											/* @__PURE__ */ jsx("rect", {
												x: "2",
												y: "2",
												width: "20",
												height: "20",
												rx: "5"
											}),
											/* @__PURE__ */ jsx("circle", {
												cx: "12",
												cy: "12",
												r: "4"
											}),
											/* @__PURE__ */ jsx("circle", {
												cx: "17.5",
												cy: "6.5",
												r: "1",
												fill: "currentColor",
												stroke: "none"
											})
										] })
									},
									{
										label: "Email",
										href: `mailto:${settings?.email}`,
										path: /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("rect", {
											x: "2",
											y: "4",
											width: "20",
											height: "16",
											rx: "2"
										}), /* @__PURE__ */ jsx("path", { d: "m3 6 9 7 9-7" })] })
									},
									{
										label: "Telepon",
										href: `tel:${settings?.phone.replace(/[^\d+]/g, "")}`,
										path: /* @__PURE__ */ jsx("path", { d: "M4 3h4l2 5-3 2a14 14 0 0 0 7 7l2-3 5 2v4a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1z" })
									}
								].map((s) => /* @__PURE__ */ jsx("a", {
									href: s.href,
									className: "w-9 h-9 border border-white/15 grid place-items-center text-white hover:bg-[var(--color-cosmic-candy)] hover:border-[var(--color-cosmic-candy)] transition-colors",
									"aria-label": s.label,
									title: s.label,
									children: /* @__PURE__ */ jsx("svg", {
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: 1.7,
										strokeLinecap: "round",
										strokeLinejoin: "round",
										className: "w-4 h-4",
										"aria-hidden": true,
										children: s.path
									})
								}, s.label))
							})
						]
					}),
					/* @__PURE__ */ jsx(FooterCol, {
						title: "Navigasi",
						links: [
							{
								label: "Beranda",
								href: "/"
							},
							{
								label: "Tentang P3M",
								href: "/profil"
							},
							{
								label: "Penelitian",
								href: "/penelitian/internal"
							},
							{
								label: "PkM",
								href: "/pkm/internal"
							},
							{
								label: "Repository",
								href: "/repository"
							}
						]
					}),
					/* @__PURE__ */ jsx(FooterCol, {
						title: "Layanan",
						links: [
							{
								label: "Monev",
								href: "/layanan/monev"
							},
							{
								label: "Seminar hasil",
								href: "/layanan/semhas"
							},
							{
								label: "Kekayaan intelektual",
								href: "/layanan/ki"
							},
							{
								label: "Panduan",
								href: "/layanan/panduan"
							},
							{
								label: "Asesmen",
								href: "/layanan/asesmen"
							}
						]
					}),
					/* @__PURE__ */ jsx(FooterCol, {
						title: "Tautan eksternal",
						links: [
							{
								label: "BIMA",
								href: "https://bima.kemdikbud.go.id"
							},
							{
								label: "SINTA",
								href: "https://sinta.kemdikbud.go.id"
							},
							{
								label: "PDDIKTI",
								href: "https://pddikti.kemdikbud.go.id"
							},
							{
								label: "BRIN",
								href: "https://brin.go.id"
							},
							{
								label: "PNM",
								href: "https://pnm.ac.id"
							}
						],
						external: true
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "pt-6 flex flex-wrap justify-between gap-3 text-[12px] tabular-nums",
				children: [/* @__PURE__ */ jsx("span", { children: "© 2026 P3M Politeknik Negeri Madiun. Seluruh hak dilindungi." }), /* @__PURE__ */ jsxs("span", { children: [
					/* @__PURE__ */ jsx("a", {
						className: "text-[var(--color-cosmic-candy)] hover:underline",
						href: `mailto:${settings?.email}`,
						children: settings?.email
					}),
					" ",
					"· ",
					settings?.phone,
					" ·",
					" ",
					settings?.mapsUrl ? /* @__PURE__ */ jsx("a", {
						href: settings?.mapsUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "hover:text-[var(--color-cosmic-candy)] hover:underline",
						children: settings?.address
					}) : settings?.address
				] })]
			})]
		})
	});
}
function FooterCol({ title, links, external }) {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h5", {
		className: "tabular-nums text-[11px] font-bold tracking-wide text-white mb-4",
		children: title
	}), /* @__PURE__ */ jsx("ul", {
		className: "flex flex-col gap-2.5",
		children: links.map((l) => external ? /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
			href: l.href,
			target: "_blank",
			rel: "noopener noreferrer",
			className: "text-[14px] hover:text-[var(--color-cosmic-candy)] transition-colors",
			children: l.label
		}) }, l.href) : /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
			href: l.href,
			className: "text-[14px] hover:text-[var(--color-cosmic-candy)] transition-colors",
			children: l.label
		}) }, l.href))
	})] });
}
//#endregion
//#region resources/js/components/animation/SmoothScroll.tsx
function SmoothScroll({ children }) {
	const lenisRef = useRef(null);
	const pathname = usePage().url;
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const lenis = new Lenis({
			duration: 1.2,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			smoothWheel: true,
			touchMultiplier: 2
		});
		lenisRef.current = lenis;
		let frame;
		function raf(time) {
			lenis.raf(time);
			frame = requestAnimationFrame(raf);
		}
		frame = requestAnimationFrame(raf);
		return () => {
			cancelAnimationFrame(frame);
			lenis.destroy();
			lenisRef.current = null;
		};
	}, []);
	useEffect(() => {
		lenisRef.current?.scrollTo(0, { immediate: true });
	}, [pathname]);
	return /* @__PURE__ */ jsx(Fragment$1, { children });
}
//#endregion
//#region resources/js/components/animation/PageProgressBar.tsx
function PageProgressBar() {
	const pathname = usePage().url;
	const [visible, setVisible] = useState(false);
	const progress = useMotionValue(0);
	const smoothProgress = useSpring(progress, {
		stiffness: 150,
		damping: 28,
		mass: .4
	});
	const isFirst = useRef(true);
	useEffect(() => {
		if (isFirst.current) {
			isFirst.current = false;
			return;
		}
		setVisible(true);
		progress.set(0);
		const ramp = animate(progress, .8, {
			duration: .6,
			ease: "easeOut"
		});
		const finishTimer = setTimeout(() => {
			ramp.stop();
			animate(progress, 1, {
				duration: .25,
				ease: "easeOut"
			});
			setTimeout(() => {
				setVisible(false);
				progress.set(0);
			}, 300);
		}, 400);
		return () => {
			ramp.stop();
			clearTimeout(finishTimer);
		};
	}, [pathname, progress]);
	return /* @__PURE__ */ jsx(motion.div, {
		animate: { opacity: visible ? 1 : 0 },
		transition: { duration: .2 },
		className: "fixed top-0 left-0 right-0 z-[300] pointer-events-none h-[3px]",
		children: /* @__PURE__ */ jsx(motion.div, {
			style: {
				scaleX: smoothProgress,
				transformOrigin: "left",
				background: "linear-gradient(90deg, var(--color-gold-500) 0%, var(--color-gold-400) 50%, var(--color-gold-500) 100%)",
				boxShadow: "0 0 12px rgba(245,166,35,0.6), 0 0 4px rgba(245,166,35,0.8)"
			},
			className: "h-full origin-left w-full"
		})
	});
}
//#endregion
//#region resources/js/Layouts/SiteLayout.tsx
function SiteLayout({ children }) {
	const { site, seo } = usePage().props;
	return /* @__PURE__ */ jsxs(SmoothScroll, { children: [
		seo && /* @__PURE__ */ jsxs(Head, {
			title: seo.path === "/" ? "" : seo.title,
			children: [
				/* @__PURE__ */ jsx("meta", {
					"head-key": "description",
					name: "description",
					content: seo.description
				}),
				/* @__PURE__ */ jsx("link", {
					"head-key": "canonical",
					rel: "canonical",
					href: seo.url
				}),
				/* @__PURE__ */ jsx("meta", {
					property: "og:title",
					content: seo.title
				}),
				/* @__PURE__ */ jsx("meta", {
					property: "og:description",
					content: seo.description
				}),
				/* @__PURE__ */ jsx("meta", {
					property: "og:url",
					content: seo.url
				}),
				/* @__PURE__ */ jsx("meta", {
					property: "og:image",
					content: seo.image
				}),
				/* @__PURE__ */ jsx("meta", {
					property: "og:site_name",
					content: "P3M Politeknik Negeri Madiun"
				}),
				/* @__PURE__ */ jsx("meta", {
					property: "og:locale",
					content: "id_ID"
				}),
				/* @__PURE__ */ jsx("meta", {
					property: "og:type",
					content: "website"
				}),
				/* @__PURE__ */ jsx("meta", {
					name: "twitter:card",
					content: "summary_large_image"
				}),
				/* @__PURE__ */ jsx("meta", {
					name: "twitter:title",
					content: seo.title
				}),
				/* @__PURE__ */ jsx("meta", {
					name: "twitter:description",
					content: seo.description
				}),
				/* @__PURE__ */ jsx("meta", {
					name: "twitter:image",
					content: seo.image
				})
			]
		}),
		/* @__PURE__ */ jsx("a", {
			href: "#main-content",
			className: "skip-to-content",
			children: "Lewati ke konten utama"
		}),
		/* @__PURE__ */ jsx(PageProgressBar, {}),
		/* @__PURE__ */ jsx(TopBar, {}),
		/* @__PURE__ */ jsx(Navbar, { logoUrl: site?.logoUrl ?? null }),
		/* @__PURE__ */ jsx("main", {
			id: "main-content",
			children
		}),
		/* @__PURE__ */ jsx(Footer, {})
	] });
}
//#endregion
export { SiteLayout as t };

//# sourceMappingURL=SiteLayout-lFU5jqVk.js.map