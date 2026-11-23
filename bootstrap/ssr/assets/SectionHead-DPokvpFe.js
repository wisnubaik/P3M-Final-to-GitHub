import { t as cn } from "./cn-S1miKZq8.js";
import { t as Reveal } from "./Reveal-BoF9AeBE.js";
import { Link } from "@inertiajs/react";
import { forwardRef } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/components/ui/SiteLink.tsx
/** Only application pages use Inertia; document and external links use normal navigation. */
var SiteLink = forwardRef(function SiteLink({ href, children, onClick, ...props }, ref) {
	const path = href.split(/[?#]/)[0];
	return /^\/(?:$|profil$|hubungi$|repository$|riset-grup$|(?:penelitian|pkm)(?:\/(?:internal|eksternal|unggulan))?$|informasi\/(?:kegiatan|laporan-keuangan|luaran|mitra|pengumuman|sinta|tkt)$|layanan\/(?:asesmen|ki|monev|panduan|semhas)$)/.test(path) ? /* @__PURE__ */ jsx(Link, {
		ref,
		href,
		...props,
		onClick: (event) => onClick?.(event),
		children
	}) : /* @__PURE__ */ jsx("a", {
		ref,
		href,
		...props,
		onClick,
		children
	});
});
//#endregion
//#region resources/js/components/ui/SectionHead.tsx
function SectionHead({ eyebrow, title, lead, link, variant = "default" }) {
	const dark = variant === "navy";
	return /* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", {
		className: "flex flex-wrap items-end justify-between gap-6 mb-10 md:mb-12",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "max-w-[640px]",
			children: [
				eyebrow && /* @__PURE__ */ jsx("p", {
					className: cn("text-[13px] font-semibold tracking-[0.01em] mb-2.5", dark ? "text-white/70" : "text-[var(--color-cosmic-candy)]"),
					children: eyebrow
				}),
				/* @__PURE__ */ jsx("h2", {
					className: cn("font-display text-[30px] md:text-[42px] lg:text-[48px] font-bold tracking-[-0.025em] leading-[1.1]", dark ? "text-white" : "text-[var(--color-absolute-zero)]"),
					children: title
				}),
				lead && /* @__PURE__ */ jsx("p", {
					className: cn("mt-4 text-[16px] leading-[1.5] tracking-[-0.4px]", dark ? "text-white/80" : "text-[var(--color-graphite)]"),
					children: lead
				})
			]
		}), link && /* @__PURE__ */ jsxs("a", {
			href: link.href,
			className: cn("group inline-flex items-center gap-2 text-[14px] font-semibold px-4 py-2.5 rounded-none border transition-colors", dark ? "text-white border-white/30 hover:bg-white hover:text-[var(--color-absolute-zero)]" : "text-[var(--color-absolute-zero)] border-[var(--color-outline-gray)] hover:bg-[var(--color-blackhole)] hover:text-white hover:border-[var(--color-blackhole)]"),
			children: [link.label, /* @__PURE__ */ jsx("span", {
				className: "transition-transform group-hover:translate-x-1",
				children: "→"
			})]
		})]
	}) });
}
//#endregion
export { SiteLink as n, SectionHead as t };

//# sourceMappingURL=SectionHead-DPokvpFe.js.map