import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/quick-access/page.tsx
function QuickAccessAdminPage() {
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("h1", {
			className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-1",
			children: "Quick Access (Beranda)"
		}),
		/* @__PURE__ */ jsx("p", {
			className: "text-sm text-[var(--color-graphite)] mb-6",
			children: "Dokumen utama beranda: Renstra Penelitian, Renstra Pengabdian, Buku Panduan, dan Petunjuk Pelaporan Keuangan."
		}),
		/* @__PURE__ */ jsx(ResourceEditor, {
			hasPublished: true,
			apiPath: "/api/admin/quick-access",
			title: "Quick Access",
			publicHref: "/",
			fields: [
				{
					key: "title",
					label: "Judul",
					required: true
				},
				{
					key: "meta",
					label: "Meta (mis. 'PDF · 2025-2029')",
					required: true
				},
				{
					key: "href",
					label: "Tautan dokumen atau halaman",
					required: true
				},
				{
					key: "iconName",
					label: "Nama ikon",
					type: "select",
					options: [
						"FileText",
						"BookOpen",
						"Wallet",
						"Star",
						"Users",
						"Award"
					],
					required: true
				}
			]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "mt-10",
			children: /* @__PURE__ */ jsx(ResourceEditor, {
				hasPublished: true,
				apiPath: "/api/admin/content-list",
				listPath: "/api/admin/content-list?section=marquee",
				extraFields: { section: "marquee" },
				title: "Teks Berjalan (Marquee)",
				publicHref: "/",
				fields: [{
					key: "text",
					label: "Teks",
					required: true
				}]
			})
		})
	] });
}
//#endregion
export { QuickAccessAdminPage as default };

//# sourceMappingURL=page-DFosK3yc.js.map