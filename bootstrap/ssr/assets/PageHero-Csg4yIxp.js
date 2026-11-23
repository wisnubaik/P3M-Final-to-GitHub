import { Link } from "@inertiajs/react";
import { Fragment } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { motion } from "framer-motion";
//#region resources/js/components/ui/Crumbs.tsx
function Crumbs({ items }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-wrap items-center gap-2 text-[13px] font-medium text-white/70 mb-6",
		children: [/* @__PURE__ */ jsx(Link, {
			href: "/",
			className: "hover:text-white transition-colors",
			children: "Beranda"
		}), items.map((c, i) => /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("span", {
			className: "opacity-50",
			children: "/"
		}), c.href ? /* @__PURE__ */ jsx(Link, {
			href: c.href,
			className: "hover:text-white transition-colors",
			children: c.label
		}) : /* @__PURE__ */ jsx("span", { children: c.label })] }, i))]
	});
}
//#endregion
//#region resources/js/components/ui/PageHero.tsx
var containerVariants = {
	hidden: {},
	visible: { transition: {
		staggerChildren: .1,
		delayChildren: .1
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
			damping: 18
		}
	}
};
function PageHero({ crumbs, title, lead }) {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative text-white py-16 md:py-24 lg:py-28 overflow-hidden bg-[var(--color-blackhole)]",
		children: [
			/* @__PURE__ */ jsx("img", {
				src: "/gedung-pnm.jpg",
				alt: "",
				"aria-hidden": true,
				sizes: "100vw",
				className: "absolute inset-0 h-full w-full object-cover",
				style: { objectPosition: "center 60%" }
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": true,
				className: "absolute inset-0 data-bloom mix-blend-multiply opacity-90"
			}),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": true,
				className: "absolute inset-0",
				style: { background: "linear-gradient(180deg, rgba(11,36,71,0.15) 0%, rgba(11,36,71,0.6) 100%)" }
			}),
			/* @__PURE__ */ jsx(motion.div, {
				"aria-hidden": true,
				animate: {
					x: [
						0,
						30,
						0
					],
					y: [
						0,
						-20,
						0
					]
				},
				transition: {
					duration: 16,
					repeat: Infinity,
					ease: "easeInOut"
				},
				className: "absolute -bottom-1/2 -right-[10%] w-[600px] h-[600px] rounded-full pointer-events-none mix-blend-screen",
				style: {
					background: "radial-gradient(circle, rgba(91,192,255,0.45) 0%, transparent 60%)",
					filter: "blur(40px)"
				}
			}),
			/* @__PURE__ */ jsx("div", {
				className: "relative max-w-[1280px] mx-auto px-5 md:px-14",
				children: /* @__PURE__ */ jsxs(motion.div, {
					initial: "hidden",
					animate: "visible",
					variants: containerVariants,
					children: [
						/* @__PURE__ */ jsx(motion.div, {
							variants: fadeUp,
							children: /* @__PURE__ */ jsx(Crumbs, { items: crumbs })
						}),
						/* @__PURE__ */ jsx(motion.h1, {
							variants: fadeUp,
							className: "font-display text-4xl md:text-6xl lg:text-[72px] font-bold tracking-[-0.025em] leading-[1.05] max-w-[900px] text-white",
							children: title
						}),
						lead && /* @__PURE__ */ jsx(motion.p, {
							variants: fadeUp,
							className: "mt-5 text-base md:text-[17px] text-white/90 leading-[1.5] max-w-[700px] tracking-[-0.4px]",
							children: lead
						})
					]
				})
			})
		]
	});
}
//#endregion
export { PageHero as t };

//# sourceMappingURL=PageHero-Csg4yIxp.js.map