import { useId, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/lib/pbl-text.ts
/** Recognize consecutive numbered lists without splitting decimal values or prose. */
function parsePblText(value) {
	const text = value.replace(/\r\n?/g, "\n").trim();
	if (!text) return {
		kind: "paragraph",
		items: []
	};
	const numbers = [...text.matchAll(/(?:^|\s)(\d{1,2})[.)]\s+/g)];
	if (numbers.length > 0 && numbers[0].index === 0 && numbers.every((match, i) => Number(match[1]) === i + 1)) {
		const items = numbers.map((match, i) => text.slice(match.index + match[0].length, numbers[i + 1]?.index ?? text.length).trim());
		if (items.every(Boolean)) return {
			kind: "ordered",
			items
		};
	}
	const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
	if (lines.every((line) => /^[-*•]\s+\S/.test(line))) return {
		kind: "unordered",
		items: lines.map((line) => line.replace(/^[-*•]\s+/, ""))
	};
	return {
		kind: "paragraph",
		items: text.split(/\n\s*\n/).filter(Boolean)
	};
}
function previewPblText(content) {
	let budget = 320;
	let shortened = false;
	const items = [];
	for (const item of content.items) {
		if (items.length >= 3 || budget <= 0) {
			shortened = true;
			break;
		}
		const limit = Math.min(budget, content.kind === "paragraph" ? 320 : 180);
		if (item.length > limit) {
			items.push(item.slice(0, limit).trimEnd() + "…");
			shortened = true;
		} else items.push(item);
		budget -= Math.min(item.length, limit);
	}
	if (items.length < content.items.length && items.length && !items.at(-1).endsWith("…")) items[items.length - 1] += "…";
	return {
		content: {
			...content,
			items
		},
		shortened
	};
}
//#endregion
//#region resources/js/components/ui/PblText.tsx
function PblText({ text, label }) {
	const id = useId();
	const [expanded, setExpanded] = useState(false);
	const full = parsePblText(text);
	const preview = previewPblText(full);
	const content = expanded ? full : preview.content;
	if (!full.items.length) return null;
	const itemClass = "whitespace-pre-line break-words [overflow-wrap:anywhere]";
	return /* @__PURE__ */ jsxs("div", {
		className: "min-w-0 text-[14px] leading-[1.75] text-[var(--color-graphite)]",
		children: [/* @__PURE__ */ jsx("div", {
			id,
			children: content.kind === "ordered" ? /* @__PURE__ */ jsx("ol", {
				className: "list-decimal space-y-1.5 pl-5 marker:font-medium",
				children: content.items.map((item, index) => /* @__PURE__ */ jsx("li", {
					className: `${itemClass} pl-1`,
					children: item
				}, index))
			}) : content.kind === "unordered" ? /* @__PURE__ */ jsx("ul", {
				className: "list-disc space-y-1.5 pl-5",
				children: content.items.map((item, index) => /* @__PURE__ */ jsx("li", {
					className: `${itemClass} pl-1`,
					children: item
				}, index))
			}) : /* @__PURE__ */ jsx("div", {
				className: "space-y-3",
				children: content.items.map((item, index) => /* @__PURE__ */ jsx("p", {
					className: itemClass,
					children: item
				}, index))
			})
		}), preview.shortened && /* @__PURE__ */ jsx("button", {
			type: "button",
			"aria-expanded": expanded,
			"aria-controls": id,
			"aria-label": `${expanded ? "Ringkas" : "Lihat selengkapnya"}: ${label}`,
			onClick: () => setExpanded((value) => !value),
			className: "mt-2 py-1 text-[13px] font-semibold text-[var(--color-cosmic-candy)] underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4",
			children: expanded ? "Ringkas" : "Lihat selengkapnya"
		})]
	});
}
//#endregion
export { PblText as t };

//# sourceMappingURL=PblText-CJA4XxCk.js.map