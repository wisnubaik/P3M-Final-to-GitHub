import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region resources/js/Pages/Admin/Editors/arsip/MetaTree.tsx
var MetaTree_exports = /* @__PURE__ */ __exportAll({ default: () => MetaTree });
function isNameSchemeArray(data) {
	return Array.isArray(data) && data.length > 0 && data.every((item) => typeof item === "object" && item !== null && !Array.isArray(item) && typeof item.name === "string");
}
function isGroupedNameLists(data) {
	if (typeof data !== "object" || data === null || Array.isArray(data)) return false;
	const values = Object.values(data);
	return values.length > 0 && values.every((v) => Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === "string" || typeof x === "number"));
}
/**
* Render generik buat field `meta` (JSON) di ArchiveBlock. dipakai buat
* blockType "highlight" dan "stat" yang bentuk datanya nested/beda-beda,
* jadi nggak di-hardcode ke satu bentuk tertentu. Sengaja bukan
* `<pre>{JSON.stringify()}</pre>` biar kebaca kayak daftar, bukan dump JSON.
*/
function MetaTree({ data, depth = 0 }) {
	if (data === null || data === void 0) return null;
	if (isNameSchemeArray(data)) return /* @__PURE__ */ jsx("ol", {
		className: depth > 0 ? "mt-1 ml-3 border-l border-[var(--color-outline-gray)] pl-3 space-y-1" : "space-y-1",
		children: data.map((item, i) => /* @__PURE__ */ jsxs("li", {
			className: "text-[13px] text-[var(--color-graphite)]",
			children: [
				i + 1,
				". ",
				item.name,
				item.scheme ? ` (${item.scheme})` : "",
				item.note ? ` ${item.note}` : ""
			]
		}, i))
	});
	if (isGroupedNameLists(data)) {
		let counter = 0;
		return /* @__PURE__ */ jsx("div", {
			className: depth > 0 ? "mt-1 ml-3 border-l border-[var(--color-outline-gray)] pl-3 space-y-2" : "space-y-2",
			children: Object.entries(data).map(([groupLabel, items]) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
				className: "text-[13px] font-semibold text-[var(--color-absolute-zero)]",
				children: groupLabel
			}), /* @__PURE__ */ jsx("ol", {
				className: "mt-1 space-y-1",
				children: items.map((name) => {
					counter += 1;
					return /* @__PURE__ */ jsxs("li", {
						className: "text-[13px] text-[var(--color-graphite)]",
						children: [
							counter,
							". ",
							name
						]
					}, counter);
				})
			})] }, groupLabel))
		});
	}
	if (Array.isArray(data)) return /* @__PURE__ */ jsx("ul", {
		className: depth > 0 ? "mt-1 ml-3 border-l border-[var(--color-outline-gray)] pl-3 space-y-1" : "space-y-1",
		children: data.map((item, i) => /* @__PURE__ */ jsx("li", {
			className: "text-[13px] text-[var(--color-graphite)]",
			children: typeof item === "object" && item !== null ? /* @__PURE__ */ jsx(MetaTree, {
				data: item,
				depth: depth + 1
			}) : /* @__PURE__ */ jsxs(Fragment, { children: ["• ", String(item)] })
		}, i))
	});
	if (typeof data === "object") {
		const entries = Object.entries(data);
		return /* @__PURE__ */ jsx("dl", {
			className: depth > 0 ? "mt-1 ml-3 border-l border-[var(--color-outline-gray)] pl-3 space-y-1.5" : "space-y-1.5",
			children: entries.map(([key, value]) => {
				const isPrimitive = typeof value !== "object" || value === null;
				return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("dt", {
					className: "text-[13px] font-semibold text-[var(--color-absolute-zero)] inline",
					children: [key, isPrimitive ? ": " : ""]
				}), isPrimitive ? /* @__PURE__ */ jsx("dd", {
					className: "inline text-[13px] text-[var(--color-graphite)]",
					children: String(value)
				}) : /* @__PURE__ */ jsx(MetaTree, {
					data: value,
					depth: depth + 1
				})] }, key);
			})
		});
	}
	return /* @__PURE__ */ jsx("span", {
		className: "text-[13px] text-[var(--color-graphite)]",
		children: String(data)
	});
}
//#endregion
export { MetaTree_exports as n, __exportAll as r, MetaTree as t };

//# sourceMappingURL=MetaTree-4vew9cF3.js.map