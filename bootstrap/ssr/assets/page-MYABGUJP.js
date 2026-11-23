import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { n as ROUTE_OPTIONS } from "./nav-config-IwlQODy6.js";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/hub-cards/page.tsx
function HubCardsAdminPage() {
	const [tab, setTab] = useState("penelitian");
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("h1", {
			className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-1",
			children: "Kartu Hub Penelitian/PkM"
		}),
		/* @__PURE__ */ jsxs("p", {
			className: "text-sm text-[var(--color-graphite)] mb-6 max-w-[600px]",
			children: [
				"3 kartu skema (Internal/Eksternal/Unggulan) di halaman hub",
				" ",
				/* @__PURE__ */ jsx("code", {
					className: "bg-[var(--color-whisper-white)] px-1 py-0.5 text-[12px]",
					children: "/penelitian"
				}),
				" dan",
				" ",
				/* @__PURE__ */ jsx("code", {
					className: "bg-[var(--color-whisper-white)] px-1 py-0.5 text-[12px]",
					children: "/pkm"
				}),
				"."
			]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "flex gap-1 mb-6 border-b border-[var(--color-outline-gray)]",
			children: ["penelitian", "pkm"].map((t) => /* @__PURE__ */ jsx("button", {
				onClick: () => setTab(t),
				className: `text-sm px-3.5 py-2.5 font-medium border-b-2 -mb-px transition-colors capitalize ${tab === t ? "border-[var(--color-absolute-zero)] text-[var(--color-absolute-zero)]" : "border-transparent text-[var(--color-graphite)] hover:text-[var(--color-absolute-zero)]"}`,
				children: t
			}, t))
		}),
		/* @__PURE__ */ jsx(ResourceEditor, {
			hasPublished: true,
			apiPath: "/api/admin/hub-cards",
			listPath: `/api/admin/hub-cards?hub=${tab}`,
			extraFields: { hub: tab },
			title: `Kartu ${tab}`,
			publicHref: `/${tab}`,
			fields: [
				{
					key: "title",
					label: "Judul",
					required: true
				},
				{
					key: "desc",
					label: "Deskripsi",
					type: "textarea",
					required: true
				},
				{
					key: "href",
					label: "Link tujuan",
					type: "select",
					options: ROUTE_OPTIONS.map((r) => r.href),
					required: true
				}
			]
		}, tab)
	] });
}
//#endregion
export { HubCardsAdminPage as default };

//# sourceMappingURL=page-MYABGUJP.js.map