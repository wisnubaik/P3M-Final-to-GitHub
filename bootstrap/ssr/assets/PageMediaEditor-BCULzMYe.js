import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx } from "react/jsx-runtime";
//#region resources/js/components/admin/PageMediaEditor.tsx
function PageMediaEditor({ section, title, groups, publicHref, images = false }) {
	return /* @__PURE__ */ jsx(ResourceEditor, {
		hasPublished: true,
		defaultUploadVisibility: "public",
		apiPath: "/api/admin/documents",
		listPath: `/api/admin/documents?sections=${section}`,
		extraFields: {
			section,
			kind: "link",
			category: images ? "gambar" : "dokumen"
		},
		title,
		publicHref,
		fields: [
			{
				key: "name",
				label: images ? "Judul gambar / dokumen" : "Nama tautan",
				required: true
			},
			{
				key: "groupTitle",
				label: "Bagian halaman",
				type: "select",
				options: groups,
				required: true
			},
			...images ? [{
				key: "category",
				label: "Tampilan",
				type: "select",
				options: ["gambar", "dokumen"],
				required: true
			}] : [],
			{
				key: "href",
				label: "Tautan atau unggah berkas publik",
				type: "file",
				required: true
			}
		]
	}, section);
}
//#endregion
export { PageMediaEditor as t };

//# sourceMappingURL=PageMediaEditor-BCULzMYe.js.map