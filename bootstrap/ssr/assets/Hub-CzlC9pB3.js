import { t as SiteLayout } from "./SiteLayout-lFU5jqVk.js";
import { n as SiteLink, t as SectionHead } from "./SectionHead-DPokvpFe.js";
import { t as Section } from "./Section-2NKVZ3ku.js";
import { n as StaggerItem, t as StaggerContainer } from "./RevealStagger-CL-Ahaxk.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { useRef } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
//#region resources/js/components/ui/HubCard.tsx
function HubCard({ href, index, title, desc, accent, bg }) {
	const ref = useRef(null);
	const mouseX = useMotionValue(0);
	const mouseY = useMotionValue(0);
	const rotateX = useTransform(mouseY, [-50, 50], [3, -3]);
	const rotateY = useTransform(mouseX, [-50, 50], [-3, 3]);
	const springX = useSpring(rotateX, {
		stiffness: 200,
		damping: 22
	});
	const springY = useSpring(rotateY, {
		stiffness: 200,
		damping: 22
	});
	const handleMouse = (e) => {
		if (!ref.current) return;
		const rect = ref.current.getBoundingClientRect();
		mouseX.set(e.clientX - rect.left - rect.width / 2);
		mouseY.set(e.clientY - rect.top - rect.height / 2);
	};
	const reset = () => {
		mouseX.set(0);
		mouseY.set(0);
	};
	return /* @__PURE__ */ jsx(motion.div, {
		style: { perspective: 1e3 },
		children: /* @__PURE__ */ jsx(motion.div, {
			style: {
				rotateX: springX,
				rotateY: springY,
				transformStyle: "preserve-3d"
			},
			children: /* @__PURE__ */ jsxs(SiteLink, {
				ref,
				href,
				onMouseMove: handleMouse,
				onMouseLeave: reset,
				className: "group relative block bg-white border border-[var(--color-outline-gray)] rounded-none p-4 min-h-[240px] hover:border-[var(--color-absolute-zero)] transition-colors duration-200 overflow-hidden",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "absolute top-0 left-0 right-0 h-1 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out",
						style: { background: accent }
					}),
					/* @__PURE__ */ jsx("div", {
						className: "tabular-nums text-[10px] tracking-[0.04em] font-bold mb-6 inline-block px-2.5 py-0.5 rounded-full text-white",
						style: { background: accent },
						children: index
					}),
					/* @__PURE__ */ jsx("div", {
						className: "font-display text-[24px] font-bold text-[var(--color-absolute-zero)] tracking-[-0.025em] leading-[1.1] mb-3",
						children: title
					}),
					/* @__PURE__ */ jsx("div", {
						className: "text-sm text-[var(--color-graphite)] leading-relaxed mb-6 tracking-[-0.35px]",
						children: desc
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "inline-flex items-center gap-1.5 tabular-nums text-[11px] font-bold  tracking-[0.02em]",
						style: { color: accent },
						children: ["Buka halaman", /* @__PURE__ */ jsx("span", {
							className: "transition-transform duration-300 group-hover:translate-x-1",
							children: "→"
						})]
					})
				]
			})
		})
	});
}
//#endregion
//#region resources/js/Pages/Research/Hub.tsx
function Page0({ cards: items }) {
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(PageHero, {
		crumbs: [{ label: "Penelitian" }],
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Mau meneliti apa",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "tahun ini"
			}),
			"?"
		] }),
		lead: "Akses skema penelitian internal, eksternal, unggulan, dan dokumen pendukung dalam satu halaman."
	}), /* @__PURE__ */ jsxs(Section, { children: [/* @__PURE__ */ jsx(SectionHead, {
		eyebrow: "Skema pendanaan",
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Tiga jalur,",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-500)]",
				children: "satu tujuan"
			}),
			"."
		] }),
		lead: "P3M PNM menyediakan beberapa jalur pendanaan riset terapan untuk dosen di seluruh program studi."
	}), /* @__PURE__ */ jsx(StaggerContainer, {
		className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
		children: items.map((item) => /* @__PURE__ */ jsx(StaggerItem, { children: /* @__PURE__ */ jsx(HubCard, { ...item }) }, item.href))
	})] })] });
}
function Page1({ cards: items }) {
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(PageHero, {
		crumbs: [{ label: "PkM" }],
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Mengabdi untuk",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "masyarakat"
			}),
			"."
		] }),
		lead: "Skema PkM untuk pemberdayaan masyarakat, desa binaan, dan kemitraan dengan industri."
	}), /* @__PURE__ */ jsxs(Section, { children: [/* @__PURE__ */ jsx(SectionHead, {
		eyebrow: "Skema PkM",
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Internal, eksternal, atau",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-500)]",
				children: "unggulan"
			}),
			"?"
		] }),
		lead: "Pilih skema yang paling sesuai dengan ide pengabdian dan target dampak masyarakat."
	}), /* @__PURE__ */ jsx(StaggerContainer, {
		className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
		children: items.map((item) => /* @__PURE__ */ jsx(StaggerItem, { children: /* @__PURE__ */ jsx(HubCard, { ...item }) }, item.href))
	})] })] });
}
var pages = {
	"penelitian": Page0,
	"pkm": Page1
};
function Hub({ hub, cards, label }) {
	const Page = pages[hub];
	return /* @__PURE__ */ jsx(SiteLayout, { children: /* @__PURE__ */ jsx(Page, { cards }) });
}
//#endregion
export { Hub as default };

//# sourceMappingURL=Hub-CzlC9pB3.js.map