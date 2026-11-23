import { t as validateProfileContent } from "./profile-tables-jRqNIgUS.js";
import { t as PageHero } from "./PageHero-Csg4yIxp.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/lib/read-json.ts
function safeUrl(value) {
	if (/[\\\x00-\x20]/.test(value)) return false;
	if (value.startsWith("/") && !value.startsWith("//")) return true;
	try {
		const url = new URL(value);
		return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
	} catch {
		return false;
	}
}
var profile_module_default = {
	page: "_page_12w9w_1",
	contents: "_contents_12w9w_9",
	section: "_section_12w9w_19",
	vision: "_vision_12w9w_32",
	textList: "_textList_12w9w_40",
	role: "_role_12w9w_43",
	clusters: "_clusters_12w9w_46"
};
//#endregion
//#region resources/js/Pages/Public/profil.tsx
var headingClass = "font-sans text-[24px] font-semibold leading-snug tracking-normal text-zinc-950";
var subheadingClass = "mb-[16px] font-sans text-[19px] font-semibold tracking-normal text-zinc-950";
var linkClass = "text-[var(--color-cosmic-candy)] underline decoration-current underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-cosmic-candy)]";
function Bullets({ items }) {
	return /* @__PURE__ */ jsx("ul", {
		className: "list-disc space-y-[8px] pl-[20px] marker:text-zinc-400",
		children: items.map((text, index) => /* @__PURE__ */ jsx("li", {
			className: "pl-[4px]",
			children: text
		}, index))
	});
}
function DataTable({ caption, headers, rows, numeric = false }) {
	return /* @__PURE__ */ jsx("div", {
		role: "region",
		"aria-label": caption,
		tabIndex: 0,
		className: "max-w-full overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-cosmic-candy)]",
		children: /* @__PURE__ */ jsxs("table", {
			className: `w-full border-collapse text-left text-[14px] leading-[1.7] ${numeric ? "min-w-[640px]" : "min-w-[600px]"}`,
			children: [
				/* @__PURE__ */ jsx("caption", {
					className: "sr-only",
					children: caption
				}),
				/* @__PURE__ */ jsx("thead", {
					className: "border-y border-zinc-300 bg-zinc-50 text-zinc-950",
					children: /* @__PURE__ */ jsx("tr", { children: headers.map((header, i) => /* @__PURE__ */ jsx("th", {
						scope: "col",
						className: `px-[16px] py-[12px] font-semibold ${numeric && i > 0 ? "w-[60px] text-right tabular-nums" : ""}`,
						children: header
					}, i)) })
				}),
				/* @__PURE__ */ jsx("tbody", {
					className: "divide-y divide-zinc-200 border-b border-zinc-300",
					children: rows.map((row, i) => /* @__PURE__ */ jsx("tr", { children: row.map((cell, j) => j === 0 ? /* @__PURE__ */ jsx("th", {
						scope: "row",
						className: `px-[16px] py-[16px] align-top font-medium text-zinc-950 ${numeric ? "min-w-[260px]" : "min-w-[140px]"}`,
						children: cell
					}, j) : /* @__PURE__ */ jsx("td", {
						className: `px-[16px] py-[16px] align-top ${numeric ? "text-right tabular-nums" : ""}`,
						children: cell
					}, j)) }, i))
				})
			]
		})
	});
}
function CellContent({ cell }) {
	if (cell === null) return /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("span", {
		"aria-hidden": "true",
		children: "–"
	}), /* @__PURE__ */ jsx("span", {
		className: "sr-only",
		children: "Tidak dicantumkan"
	})] });
	if (typeof cell === "number") return cell;
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-[16px]",
		children: [cell.text && /* @__PURE__ */ jsx("p", {
			className: "whitespace-pre-line break-words",
			children: cell.text
		}), cell.items.length > 0 && (cell.ordered ? /* @__PURE__ */ jsx("ol", {
			className: "list-decimal space-y-[8px] pl-[20px]",
			children: cell.items.map((text, index) => /* @__PURE__ */ jsx("li", {
				className: "whitespace-pre-line break-words",
				children: text
			}, index))
		}) : /* @__PURE__ */ jsx(Bullets, { items: cell.items }))]
	});
}
function NativeProfileDocument({ content }) {
	return /* @__PURE__ */ jsx("div", {
		className: "space-y-[32px]",
		children: content.tables.map((table, index) => /* @__PURE__ */ jsxs("section", { children: [
			table.title && /* @__PURE__ */ jsx("h4", {
				className: "mb-[12px] font-sans text-[16px] font-semibold tracking-normal text-zinc-950",
				children: table.title
			}),
			table.intro && /* @__PURE__ */ jsx("p", {
				className: "mb-[16px] whitespace-pre-line text-[14px] text-zinc-600",
				children: table.intro
			}),
			/* @__PURE__ */ jsx(DataTable, {
				caption: table.caption,
				headers: table.headers,
				numeric: table.numeric,
				rows: table.rows.map((row) => row.map((cell, col) => /* @__PURE__ */ jsx(CellContent, { cell }, col)))
			}),
			table.note && /* @__PURE__ */ jsx("p", {
				className: "mt-[12px] whitespace-pre-line text-[13px] text-zinc-500",
				children: table.note
			})
		] }, index))
	});
}
function Paragraphs({ items }) {
	return /* @__PURE__ */ jsx("div", {
		className: "max-w-[75ch] space-y-[20px]",
		children: items.map((item) => /* @__PURE__ */ jsx("p", {
			className: "whitespace-pre-line break-words",
			children: item.text
		}, item.id))
	});
}
function TextList({ items }) {
	return /* @__PURE__ */ jsx("ol", {
		className: `${profile_module_default.textList} max-w-[75ch] list-decimal space-y-[14px] pl-[24px] marker:text-zinc-500`,
		children: items.map((item) => /* @__PURE__ */ jsx("li", {
			className: "whitespace-pre-line break-words pl-[8px]",
			children: item.text
		}, item.id))
	});
}
function ProfileMedia({ items }) {
	return /* @__PURE__ */ jsx("div", {
		className: "space-y-[48px]",
		children: items.map((item) => {
			const content = item.profileTable ? validateProfileContent(JSON.parse(item.profileTable.content)) : null;
			const hasSource = !!item.href && safeUrl(item.href);
			return content ? /* @__PURE__ */ jsxs("section", {
				"aria-labelledby": `media-${item.id}`,
				children: [
					/* @__PURE__ */ jsx("h3", {
						id: `media-${item.id}`,
						className: `${subheadingClass} scroll-mt-[144px]`,
						children: item.name
					}),
					/* @__PURE__ */ jsx(NativeProfileDocument, { content }),
					hasSource && /* @__PURE__ */ jsxs("details", {
						className: "mt-[16px] text-[13px] leading-relaxed text-zinc-500",
						children: [/* @__PURE__ */ jsx("summary", {
							className: "w-fit cursor-pointer py-[4px] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2",
							children: "Lihat gambar."
						}), /* @__PURE__ */ jsxs("a", {
							href: item.href,
							target: "_blank",
							rel: "noopener noreferrer",
							className: `${linkClass} mt-[8px] inline-block`,
							children: [item.name, /* @__PURE__ */ jsx("span", {
								className: "sr-only",
								children: " (tab baru)"
							})]
						})]
					})
				]
			}, item.id) : hasSource ? /* @__PURE__ */ jsx("div", {
				className: "border-b border-zinc-200 pb-[16px]",
				children: /* @__PURE__ */ jsxs("a", {
					href: item.href,
					target: "_blank",
					rel: "noopener noreferrer",
					className: `${linkClass} break-words font-medium`,
					children: [item.name, /* @__PURE__ */ jsx("span", {
						className: "sr-only",
						children: " (tab baru)"
					})]
				})
			}, item.id) : null;
		})
	});
}
function Page({ profileLists, media, focusClusters: clusters }) {
	const [intro, visi, misi, tujuan, tupoksi, ketua, sekretaris] = [
		"pengantar",
		"visi",
		"misi",
		"tujuan",
		"tupoksi",
		"ketua",
		"sekretaris"
	].map((key) => profileLists[`profil-${key}`] ?? []);
	const usableMedia = media.map((item) => ({
		...item,
		href: item.href?.trim() ?? ""
	})).filter((item) => item.profileTable ? validateProfileContent(JSON.parse(item.profileTable.content)).tables.length > 0 : item.href !== "" && safeUrl(item.href));
	const groups = (title) => usableMedia.filter((item) => item.groupTitle === title);
	const sections = [];
	if (intro.length > 0) sections.push({
		id: "tentang-p3m",
		title: "Tentang P3M",
		content: /* @__PURE__ */ jsx(Paragraphs, { items: intro })
	});
	const organisasi = groups("Struktur Organisasi");
	if (organisasi.length > 0) sections.push({
		id: "struktur-organisasi",
		title: "Struktur organisasi",
		content: /* @__PURE__ */ jsx(ProfileMedia, { items: organisasi })
	});
	if (visi.length > 0 || misi.length > 0) sections.push({
		id: "visi-misi",
		title: visi.length > 0 && misi.length > 0 ? "Visi dan misi" : visi.length > 0 ? "Visi" : "Misi",
		content: /* @__PURE__ */ jsxs("div", {
			className: "space-y-[32px]",
			children: [visi.length > 0 && /* @__PURE__ */ jsxs("div", {
				className: profile_module_default.vision,
				children: [misi.length > 0 && /* @__PURE__ */ jsx("h3", {
					className: subheadingClass,
					children: "Visi"
				}), /* @__PURE__ */ jsx(Paragraphs, { items: visi })]
			}), misi.length > 0 && /* @__PURE__ */ jsxs("div", { children: [visi.length > 0 && /* @__PURE__ */ jsx("h3", {
				className: subheadingClass,
				children: "Misi"
			}), /* @__PURE__ */ jsx(TextList, { items: misi })] })]
		})
	});
	for (const item of [{
		id: "tujuan",
		title: "Tujuan",
		items: tujuan
	}, {
		id: "tugas-fungsi",
		title: "Tugas pokok dan fungsi",
		items: tupoksi
	}]) if (item.items.length > 0) sections.push({
		id: item.id,
		title: item.title,
		content: /* @__PURE__ */ jsx(TextList, { items: item.items })
	});
	const roles = [{
		id: "tugas-ketua",
		title: "Ketua P3M",
		items: ketua
	}, {
		id: "tugas-sekretaris",
		title: "Sekretaris P3M",
		items: sekretaris
	}].filter((role) => role.items.length > 0);
	if (roles.length > 0) sections.push({
		id: "pembagian-tugas",
		title: "Pembagian tugas",
		content: /* @__PURE__ */ jsx("div", {
			className: "space-y-[40px]",
			children: roles.map((role) => /* @__PURE__ */ jsxs("section", {
				"aria-labelledby": role.id,
				className: profile_module_default.role,
				children: [/* @__PURE__ */ jsx("h3", {
					id: role.id,
					className: `${subheadingClass} scroll-mt-[160px]`,
					children: role.title
				}), /* @__PURE__ */ jsx(TextList, { items: role.items })]
			}, role.id))
		})
	});
	if (clusters.length > 0) sections.push({
		id: "bidang-fokus",
		title: "Bidang fokus riset",
		content: /* @__PURE__ */ jsx("dl", {
			className: `${profile_module_default.clusters} grid grid-cols-1 gap-x-[40px] gap-y-[24px] md:grid-cols-2`,
			children: clusters.map((item) => /* @__PURE__ */ jsxs("div", {
				className: "min-w-0 border-t border-zinc-200 pt-[16px]",
				children: [/* @__PURE__ */ jsx("dt", {
					className: "break-words font-semibold text-zinc-950",
					children: item.title
				}), /* @__PURE__ */ jsx("dd", {
					className: "mt-[8px] whitespace-pre-line break-words text-zinc-600",
					children: item.desc
				})]
			}, item.id))
		})
	});
	const documentGroups = [
		{
			id: "renstra-klaster",
			title: "Renstra dan Klaster Riset"
		},
		{
			id: "peta-jalan",
			title: "Peta Jalan Penelitian Institusi"
		},
		{
			id: "selayang-pandang",
			title: "Selayang Pandang P3M"
		}
	];
	for (const group of documentGroups) {
		const items = groups(group.title);
		if (items.length > 0) sections.push({
			...group,
			content: /* @__PURE__ */ jsx(ProfileMedia, { items })
		});
	}
	const knownGroups = /* @__PURE__ */ new Set(["Struktur Organisasi", ...documentGroups.map((group) => group.title)]);
	[...new Set(usableMedia.map((item) => item.groupTitle))].filter((title) => !knownGroups.has(title)).forEach((title, index) => {
		sections.push({
			id: `dokumen-profil-${index + 1}`,
			title: title || "Dokumen profil",
			content: /* @__PURE__ */ jsx(ProfileMedia, { items: groups(title) })
		});
	});
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		crumbs: [{ label: "Profil P3M" }],
		title: "Pusat Penelitian dan Pengabdian kepada Masyarakat",
		lead: "Politeknik Negeri Madiun"
	}), /* @__PURE__ */ jsx("div", {
		className: `${profile_module_default.page} bg-white font-sans tracking-normal text-zinc-800`,
		children: /* @__PURE__ */ jsx("div", {
			className: "mx-auto max-w-[1280px] px-[20px] py-[40px] md:px-[56px] md:py-[56px]",
			children: sections.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "text-[16px] leading-relaxed text-zinc-600",
				children: "Informasi profil belum tersedia."
			}) : /* @__PURE__ */ jsxs("div", {
				className: "grid min-w-0 grid-cols-1 gap-[32px] lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-[56px]",
				children: [/* @__PURE__ */ jsxs("nav", {
					"aria-label": "Daftar isi profil",
					className: `${profile_module_default.contents} min-w-0 self-start lg:sticky lg:top-[144px] lg:max-h-[calc(100dvh-176px)] lg:overflow-y-auto`,
					children: [/* @__PURE__ */ jsx("p", {
						className: "mb-[12px] text-[14px] font-semibold text-zinc-950",
						children: "Pada halaman ini"
					}), /* @__PURE__ */ jsx("ul", {
						className: "flex flex-wrap gap-x-[24px] gap-y-[4px] lg:flex-col lg:gap-0",
						children: sections.map((section) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
							href: `#${section.id}`,
							className: "block break-words py-[7px] text-[14px] leading-relaxed text-zinc-600 underline-offset-4 hover:text-zinc-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cosmic-candy)]",
							children: section.title
						}) }, section.id))
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "min-w-0",
					children: sections.map((section) => /* @__PURE__ */ jsxs("section", {
						id: section.id,
						"aria-labelledby": `${section.id}-judul`,
						className: `${profile_module_default.section} scroll-mt-[144px] py-[40px] first:pt-0 last:pb-0 md:py-[48px]`,
						children: [/* @__PURE__ */ jsx("h2", {
							id: `${section.id}-judul`,
							className: `${headingClass} mb-[24px] break-words`,
							children: section.title
						}), /* @__PURE__ */ jsx("div", {
							className: "min-w-0 text-[16px] leading-[1.8]",
							children: section.content
						})]
					}, section.id))
				})]
			})
		})
	})] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=profil-Zap_MEFG.js.map