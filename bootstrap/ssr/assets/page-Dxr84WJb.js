import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/dokumen-repository/page.tsx
function Page() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
		className: "text-sm text-[var(--color-graphite)] mb-5 max-w-[640px]",
		children: [
			"Halaman ini mengelola isi menu ",
			/* @__PURE__ */ jsx("b", { children: "Repository" }),
			" di front-end (",
			/* @__PURE__ */ jsx("b", { children: "/repository" }),
			"), yaitu kumpulan dokumen umum P3M seperti Renstra, buku panduan, dan template proposal. Dokumen untuk menu Layanan dan Informasi dikelola terpisah.",
			/* @__PURE__ */ jsx("br", {}),
			/* @__PURE__ */ jsx("br", {}),
			/* @__PURE__ */ jsx("b", { children: "Judul kelompok" }),
			" adalah judul sub-bagian di halaman Repository."
		]
	}), /* @__PURE__ */ jsx(ResourceEditor, {
		hasPublished: true,
		flagEmptyField: "href",
		apiPath: "/api/admin/documents",
		listPath: "/api/admin/documents?sections=repository",
		publicHref: "/repository",
		title: "Dokumen Repository",
		filters: [{
			key: "groupTitle",
			label: "Kelompok"
		}],
		sortKeys: [{
			key: "section",
			dir: "asc"
		}, {
			key: "order",
			dir: "asc"
		}],
		fields: [
			{
				key: "section",
				label: "Halaman (section)",
				required: true,
				type: "select",
				options: ["repository"]
			},
			{
				key: "groupTitle",
				label: "Judul kelompok",
				required: true
			},
			{
				key: "name",
				label: "Nama dokumen",
				required: true
			},
			{
				key: "kind",
				label: "Jenis dokumen",
				required: true,
				type: "select",
				options: [
					"pdf",
					"docx",
					"xlsx",
					"pptx",
					"link"
				]
			},
			{
				key: "year",
				label: "Tahun (opsional)"
			},
			{
				key: "href",
				label: "File dokumen (opsional)",
				type: "file"
			},
			{
				key: "groupMark",
				label: "Badge 3 huruf (opsional)"
			},
			{
				key: "order",
				label: "Urutan",
				type: "number"
			}
		]
	})] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=page-Dxr84WJb.js.map