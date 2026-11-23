import { r as __exportAll, t as MetaTree } from "./MetaTree-4vew9cF3.js";
import { useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/arsip/BlockView.tsx
var BlockView_exports = /* @__PURE__ */ __exportAll({
	ImageGallery: () => ImageGallery,
	default: () => BlockView
});
var TYPE_ICON = {
	file: "📄",
	link: "🔗",
	bulletin: "📰",
	highlight: "🏆",
	stat: "📊",
	table: "📋",
	image: "🖼️"
};
function renderRichText(text) {
	return text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s]+)/g).map((token, i) => {
		if (!token) return null;
		if (token.startsWith("**") && token.endsWith("**")) return /* @__PURE__ */ jsx("strong", {
			className: "font-semibold text-[var(--color-absolute-zero)]",
			children: token.slice(2, -2)
		}, i);
		if (/^https?:\/\//.test(token)) return /* @__PURE__ */ jsx("a", {
			href: token,
			target: "_blank",
			rel: "noopener noreferrer",
			className: "text-[var(--color-sunset-burst)] break-all hover:underline",
			children: token
		}, i);
		return token;
	});
}
function ImageGallery({ images }) {
	const [openIndex, setOpenIndex] = useState(null);
	if (images.length === 0) return null;
	const close = () => setOpenIndex(null);
	const prev = () => setOpenIndex((i) => i === null ? null : (i - 1 + images.length) % images.length);
	const next = () => setOpenIndex((i) => i === null ? null : (i + 1) % images.length);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
		className: "columns-1 sm:columns-2 gap-2 border border-[var(--color-outline-gray)] bg-white p-3",
		children: images.map((img, i) => /* @__PURE__ */ jsxs("button", {
			type: "button",
			onClick: () => setOpenIndex(i),
			title: img.title ?? "Gambar arsip",
			className: "group relative block w-full mb-2 break-inside-avoid overflow-hidden border border-[var(--color-outline-gray)] bg-[var(--color-whisper-white)]",
			children: [/* @__PURE__ */ jsx("img", {
				src: img.url ?? void 0,
				alt: img.title ?? "Gambar arsip",
				className: "w-full h-auto block"
			}), /* @__PURE__ */ jsx("div", {
				className: "absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors",
				children: /* @__PURE__ */ jsx("span", {
					className: "opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 text-white text-[11px] font-semibold px-2.5 py-1 flex items-center gap-1",
					children: "🔍 Perbesar"
				})
			})]
		}, img.id))
	}), openIndex !== null && /* @__PURE__ */ jsxs("div", {
		className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-4",
		onClick: close,
		role: "dialog",
		"aria-modal": "true",
		children: [
			/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: (e) => {
					e.stopPropagation();
					close();
				},
				className: "absolute top-4 right-4 text-white/80 hover:text-white text-2xl leading-none",
				"aria-label": "Tutup",
				children: "✕"
			}),
			images.length > 1 && /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: (e) => {
					e.stopPropagation();
					prev();
				},
				className: "absolute left-3 sm:left-6 text-white/80 hover:text-white text-3xl leading-none px-2",
				"aria-label": "Sebelumnya",
				children: "‹"
			}),
			/* @__PURE__ */ jsx("img", {
				src: images[openIndex].url ?? void 0,
				alt: images[openIndex].title ?? "Gambar arsip",
				className: "max-w-full max-h-[85vh] object-contain",
				onClick: (e) => e.stopPropagation()
			}),
			images.length > 1 && /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: (e) => {
					e.stopPropagation();
					next();
				},
				className: "absolute right-3 sm:right-6 text-white/80 hover:text-white text-3xl leading-none px-2",
				"aria-label": "Berikutnya",
				children: "›"
			}),
			/* @__PURE__ */ jsxs("span", {
				className: "absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-[12px]",
				children: [
					openIndex + 1,
					" / ",
					images.length
				]
			})
		]
	})] });
}
function TableBlock({ block, meta }) {
	const columns = meta.columns ?? [];
	return /* @__PURE__ */ jsxs("div", {
		className: "border border-[var(--color-outline-gray)] bg-white px-4 py-3",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-2 mb-2.5",
			children: [/* @__PURE__ */ jsx("span", {
				className: "text-base leading-none",
				children: TYPE_ICON.table
			}), /* @__PURE__ */ jsx("span", {
				className: "text-sm font-semibold text-[var(--color-absolute-zero)]",
				children: block.title
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ jsxs("table", {
				className: "w-full text-[13px] border-collapse",
				children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsx("tr", {
					className: "bg-[var(--color-whisper-white)]",
					children: columns.map((col) => /* @__PURE__ */ jsx("th", {
						className: "text-left font-semibold text-[var(--color-absolute-zero)] border border-[var(--color-outline-gray)] px-2.5 py-1.5",
						children: col
					}, col))
				}) }), meta.sections ? meta.sections.map((section) => /* @__PURE__ */ jsxs("tbody", { children: [/* @__PURE__ */ jsx("tr", {
					className: "bg-[var(--color-navy-100)]/40",
					children: /* @__PURE__ */ jsxs("td", {
						colSpan: columns.length,
						className: "font-semibold text-[var(--color-absolute-zero)] border border-[var(--color-outline-gray)] px-2.5 py-1.5",
						children: [section.label, section.total ? `, ${section.total} judul` : ""]
					})
				}), section.rows.map((row, i) => /* @__PURE__ */ jsx("tr", { children: row.map((cell, j) => /* @__PURE__ */ jsx("td", {
					className: "text-[var(--color-graphite)] border border-[var(--color-outline-gray)] px-2.5 py-1.5",
					children: cell || "–"
				}, j)) }, i))] }, section.label)) : /* @__PURE__ */ jsx("tbody", { children: (meta.rows ?? []).map((row, i) => /* @__PURE__ */ jsx("tr", { children: row.map((cell, j) => /* @__PURE__ */ jsx("td", {
					className: "text-[var(--color-graphite)] border border-[var(--color-outline-gray)] px-2.5 py-1.5",
					children: cell || "–"
				}, j)) }, i)) })]
			})
		})]
	});
}
function BlockView({ block }) {
	let meta = null;
	if (block.meta) try {
		meta = JSON.parse(block.meta);
	} catch {
		meta = null;
	}
	if (block.blockType === "heading") return /* @__PURE__ */ jsx("h3", {
		className: "font-display text-[14px] font-bold text-[var(--color-absolute-zero)] uppercase tracking-wide pt-5 pb-1.5 border-b border-[var(--color-outline-gray)] mt-1 first:mt-0 first:pt-0",
		children: block.title
	});
	if (block.blockType === "file") {
		if (block.url) return /* @__PURE__ */ jsxs("a", {
			href: block.url,
			target: "_blank",
			rel: "noopener noreferrer",
			className: "flex items-center gap-2.5 border border-[var(--color-outline-gray)] bg-white px-3.5 py-2.5 text-sm hover:border-[var(--color-cosmic-candy)] transition-colors",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "text-base leading-none shrink-0",
					children: TYPE_ICON.file
				}),
				/* @__PURE__ */ jsx("span", {
					className: "text-[var(--color-absolute-zero)] flex-1 min-w-0 break-words",
					children: block.title
				}),
				/* @__PURE__ */ jsx("span", {
					className: "text-[11px] text-[var(--color-sunset-burst)] shrink-0",
					children: "Buka ↗"
				})
			]
		});
		return /* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-2.5 border border-[var(--color-outline-gray)] bg-white px-3.5 py-2.5 text-sm",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "text-base leading-none shrink-0 opacity-50",
					children: TYPE_ICON.file
				}),
				/* @__PURE__ */ jsx("span", {
					className: "text-[var(--color-absolute-zero)] flex-1 min-w-0 break-words",
					children: block.title
				}),
				/* @__PURE__ */ jsx("span", {
					className: "inline-block bg-[var(--color-rose-600)]/10 text-[var(--color-rose-600)] text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 shrink-0",
					children: "Belum ada link"
				})
			]
		});
	}
	if (block.blockType === "link") {
		const resolvedUrl = meta && typeof meta === "object" && "resolvedUrl" in meta ? String(meta.resolvedUrl) : null;
		return /* @__PURE__ */ jsxs("a", {
			href: block.url ?? "#",
			target: "_blank",
			rel: "noopener noreferrer",
			className: "flex flex-col gap-1 border border-[var(--color-outline-gray)] bg-white px-3.5 py-2.5 text-sm hover:border-[var(--color-cosmic-candy)] transition-colors",
			children: [
				/* @__PURE__ */ jsxs("span", {
					className: "flex items-center gap-2 text-[var(--color-absolute-zero)] font-medium",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "text-base leading-none",
							children: TYPE_ICON.link
						}),
						" ",
						block.title
					]
				}),
				/* @__PURE__ */ jsx("span", {
					className: "text-[12px] text-[var(--color-sunset-burst)] break-all pl-6",
					children: block.url
				}),
				resolvedUrl && /* @__PURE__ */ jsxs("span", {
					className: "text-[11px] text-[var(--color-graphite)] pl-6",
					children: ["→ ", resolvedUrl]
				})
			]
		});
	}
	if (block.blockType === "text") return /* @__PURE__ */ jsx("p", {
		className: "text-sm text-[var(--color-graphite)] bg-[var(--color-whisper-white)] border border-[var(--color-outline-gray)] px-3.5 py-2.5 whitespace-pre-wrap",
		children: block.body
	});
	if (block.blockType === "bulletin") return /* @__PURE__ */ jsxs("div", {
		className: "border-l-[3px] border-l-[var(--color-cosmic-candy)] border-y border-r border-[var(--color-outline-gray)] bg-white px-4 py-3",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-2 mb-1.5 flex-wrap",
			children: [/* @__PURE__ */ jsx("span", {
				className: "inline-block bg-[var(--color-navy-100)] text-[var(--color-navy-700)] text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5",
				children: block.date
			}), block.title && /* @__PURE__ */ jsx("span", {
				className: "text-sm font-semibold text-[var(--color-absolute-zero)]",
				children: block.title
			})]
		}), block.body && /* @__PURE__ */ jsx("p", {
			className: "text-[13px] text-[var(--color-graphite)] whitespace-pre-wrap leading-relaxed",
			children: renderRichText(block.body)
		})]
	});
	if (block.blockType === "highlight" || block.blockType === "stat") return /* @__PURE__ */ jsxs("div", {
		className: "border border-[var(--color-outline-gray)] bg-white px-4 py-3",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex items-center gap-2 mb-2.5",
			children: [/* @__PURE__ */ jsx("span", {
				className: "text-base leading-none",
				children: TYPE_ICON[block.blockType]
			}), /* @__PURE__ */ jsx("span", {
				className: "text-sm font-semibold text-[var(--color-absolute-zero)]",
				children: block.title
			})]
		}), meta ? /* @__PURE__ */ jsx(MetaTree, { data: meta }) : /* @__PURE__ */ jsx("span", {
			className: "text-[13px] text-[var(--color-graphite)]",
			children: "(kosong)"
		})]
	});
	if (block.blockType === "image" && block.url) return /* @__PURE__ */ jsx(ImageGallery, { images: [block] });
	if (block.blockType === "table" && meta && typeof meta === "object") return /* @__PURE__ */ jsx(TableBlock, {
		block,
		meta
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "border border-dashed border-[var(--color-outline-gray)] px-3.5 py-2.5 text-sm text-[var(--color-graphite)]",
		children: [
			/* @__PURE__ */ jsx("span", {
				className: "text-[10px] uppercase font-bold text-[var(--color-graphite)] mr-2",
				children: block.blockType
			}),
			block.title,
			block.body && /* @__PURE__ */ jsx("div", {
				className: "mt-1 whitespace-pre-wrap",
				children: block.body
			})
		]
	});
}
//#endregion
export { BlockView_exports as n, ImageGallery as r, BlockView as t };

//# sourceMappingURL=BlockView-BK8rHngu.js.map