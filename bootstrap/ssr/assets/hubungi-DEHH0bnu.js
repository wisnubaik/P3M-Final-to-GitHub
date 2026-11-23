import { t as Section } from "./Section-2NKVZ3ku.js";
import { t as Reveal } from "./Reveal-BoF9AeBE.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { useState } from "react";
import { AtSign, Inbox, Mail, MapPin, Phone } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/components/ui/StaffAvatar.tsx
function StaffAvatar({ photoUrl, name, initial }) {
	const [failed, setFailed] = useState(false);
	if (photoUrl && !failed) return /* @__PURE__ */ jsx("div", {
		className: "w-28 h-28 md:w-36 md:h-36 shrink-0 overflow-hidden rounded-full shadow-[0_10px_30px_-10px_rgba(11,23,58,0.45)]",
		children: /* @__PURE__ */ jsx("img", {
			src: photoUrl,
			alt: name,
			onError: () => setFailed(true),
			className: "w-full h-full object-cover object-top"
		})
	});
	return /* @__PURE__ */ jsx("div", {
		className: "w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-[var(--color-absolute-zero)] to-[var(--color-absolute-zero)]/75 grid place-items-center text-white font-display font-bold text-3xl md:text-4xl tracking-[-0.025em] shrink-0 shadow-[0_10px_30px_-10px_rgba(11,23,58,0.45)]",
		children: initial
	});
}
//#endregion
//#region resources/js/Pages/Public/hubungi.tsx
function Page({ staff, contact }) {
	const settings = {
		institution: "Pusat Penelitian dan Pengabdian Kepada Masyarakat · Politeknik Negeri Madiun",
		officeTitle: "Kantor P3M PNM",
		officeDescription: "Pusat Penelitian dan Pengabdian Kepada Masyarakat. Kunjungi kami pada hari kerja untuk konsultasi langsung.",
		email: "p3m@pnm.ac.id",
		phone: "(0351) 452970",
		fax: "(0351) 452960",
		instagram: "@p3m_pnm",
		address: "Jl. Serayu No.84, Pandean, Taman, Kota Madiun, Jawa Timur 63133",
		mapsUrl: "https://www.google.com/maps/place/Politeknik+Negeri+Madiun/@-7.647663,111.526374,17z/data=!3m1!4b1!4m6!3m5!1s0x2e79be55b03d3d8f:0x1151682f4c35e5b4!8m2!3d-7.647663!4d111.526374!16s%2Fg%2F1hc0qyjt2?entry=ttu",
		poBox: "PO BOX 84 Madiun",
		...contact
	};
	const igHandle = settings.instagram.replace(/^@/, "");
	const CONTACTS = [
		{
			icon: MapPin,
			label: "Alamat",
			value: settings.address,
			href: settings.mapsUrl || void 0,
			external: true
		},
		{
			icon: Mail,
			label: "Email",
			value: settings.email,
			href: `mailto:${settings.email}?subject=${encodeURIComponent("Pertanyaan untuk P3M PNM")}`
		},
		{
			icon: Phone,
			label: "Telepon & Fax",
			value: settings.fax ? `${settings.phone} · Fax: ${settings.fax}` : settings.phone,
			href: `tel:${settings.phone.replace(/[^\d+]/g, "")}`
		},
		{
			icon: AtSign,
			label: "Instagram",
			value: settings.instagram,
			href: `https://instagram.com/${igHandle}`,
			external: true
		},
		...settings.poBox ? [{
			icon: Inbox,
			label: "PO BOX",
			value: settings.poBox,
			href: void 0,
			external: false
		}] : []
	];
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx(PageHero, {
		crumbs: [{ label: "Hubungi kami" }],
		title: /* @__PURE__ */ jsxs(Fragment$1, { children: [
			"Hubungi",
			" ",
			/* @__PURE__ */ jsx("em", {
				className: "font-serif italic font-normal text-[var(--color-gold-400)]",
				children: "Kami!"
			})
		] }),
		lead: "Silahkan untuk menghubungi kontak di bawah untuk informasi seputar penelitian, pengabdian, kerjasama industri, atau layanan kekayaan intelektual."
	}), /* @__PURE__ */ jsx(Section, { children: /* @__PURE__ */ jsxs("div", {
		className: "grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-10",
		children: [/* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", {
			className: "relative data-bloom text-white rounded-none p-10 overflow-hidden",
			children: [/* @__PURE__ */ jsx("div", {
				"aria-hidden": true,
				className: "absolute -bottom-1/3 -right-[10%] w-[400px] h-[400px] rounded-full pointer-events-none mix-blend-screen",
				style: {
					background: "radial-gradient(circle, rgba(91,192,255,0.45) 0%, transparent 60%)",
					filter: "blur(30px)"
				}
			}), /* @__PURE__ */ jsxs("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ jsx("h3", {
						className: "font-display text-[30px] font-bold tracking-[-0.025em] mb-3",
						children: settings.officeTitle
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-white/85 text-[14px] leading-[1.5] mb-8 tracking-[-0.35px]",
						children: settings.officeDescription
					}),
					/* @__PURE__ */ jsx("ul", {
						className: "flex flex-col gap-5",
						children: CONTACTS.map(({ icon: Icon, label, value, href, external }) => /* @__PURE__ */ jsxs("li", {
							className: "flex gap-3.5 items-start",
							children: [/* @__PURE__ */ jsx("div", {
								className: "w-9 h-9 bg-black/30 rounded-none grid place-items-center shrink-0 text-white",
								children: /* @__PURE__ */ jsx(Icon, { size: 18 })
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "tabular-nums text-[10px]  tracking-[0.04em] text-white/80 font-bold mb-0.5",
								children: label
							}), href ? /* @__PURE__ */ jsx("a", {
								href,
								...external ? {
									target: "_blank",
									rel: "noopener noreferrer"
								} : {},
								className: "text-[14px] leading-snug underline decoration-white/30 underline-offset-2 hover:decoration-white transition-colors",
								children: value
							}) : /* @__PURE__ */ jsx("div", {
								className: "text-[14px] leading-snug",
								children: value
							})] })]
						}, label))
					})
				]
			})]
		}) }), /* @__PURE__ */ jsxs("div", {
			className: "flex flex-col gap-5",
			children: [/* @__PURE__ */ jsx(Reveal, { children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
				className: "inline-flex items-center gap-2 tabular-nums text-[11px] font-bold  tracking-[0.04em] text-[var(--color-cosmic-candy)] mb-3",
				children: "Tim P3M"
			}), /* @__PURE__ */ jsxs("h2", {
				className: "font-display text-[30px] md:text-[42px] font-bold text-[var(--color-absolute-zero)] tracking-[-0.025em] leading-[1.1]",
				children: [
					"Siapa yang bisa",
					" ",
					/* @__PURE__ */ jsx("em", {
						className: "font-serif italic font-normal text-[var(--color-cosmic-candy)]",
						children: "dihubungi"
					}),
					"?"
				]
			})] }) }), staff.map((s, i) => /* @__PURE__ */ jsx(Reveal, {
				delay: i * .1,
				children: /* @__PURE__ */ jsxs("div", {
					className: "bg-white border border-black/[0.08] rounded-none p-7 flex gap-7 items-center shadow-[0_1px_4px_rgba(11,23,58,0.05)] transition-all duration-300 hover:border-[var(--color-absolute-zero)]/30 hover:shadow-[0_16px_40px_-20px_rgba(11,23,58,0.35)] hover:-translate-y-0.5",
					children: [/* @__PURE__ */ jsx(StaffAvatar, {
						photoUrl: s.photoUrl,
						name: s.name,
						initial: s.initial
					}), /* @__PURE__ */ jsxs("div", {
						className: "pl-7 border-l border-black/[0.08]",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "tabular-nums text-[11px]  tracking-[0.08em] font-bold text-[var(--color-cosmic-candy)] mb-1",
								children: s.role
							}),
							/* @__PURE__ */ jsx("div", {
								className: "font-display text-[18px] font-semibold text-[var(--color-absolute-zero)] tracking-[-0.025em] mb-3",
								children: s.name
							}),
							/* @__PURE__ */ jsx("div", {
								className: "text-[13px] text-[var(--color-graphite)] leading-[1.5] space-y-1",
								children: s.details.map(([k, v]) => /* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsx("strong", {
										className: "text-[var(--color-absolute-zero)] font-semibold",
										children: k
									}),
									" ",
									"· ",
									v
								] }, k))
							})
						]
					})]
				})
			}, s.name))]
		})]
	}) })] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=hubungi-DEHH0bnu.js.map