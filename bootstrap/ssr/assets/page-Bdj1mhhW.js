import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/riset-grup/page.tsx
function Page() {
	return /* @__PURE__ */ jsx(ResourceEditor, {
		hasPublished: true,
		apiPath: "/api/admin/riset-grup",
		publicHref: "/riset-grup",
		title: "Riset Grup",
		fields: [
			{
				key: "nama",
				label: "Nama riset grup",
				required: true
			},
			{
				key: "ketua",
				label: "Ketua",
				required: true
			},
			{
				key: "fokus",
				label: "Fokus riset",
				required: true
			},
			{
				key: "deskripsi",
				label: "Deskripsi",
				type: "textarea",
				required: true
			},
			{
				key: "logoUrl",
				label: "Logo (opsional)",
				type: "image"
			},
			{
				key: "roadmapHref",
				label: "Roadmap (opsional)",
				type: "file"
			},
			{
				key: "anggota",
				label: "Jumlah anggota",
				type: "number"
			},
			{
				key: "order",
				label: "Urutan",
				type: "number"
			}
		]
	});
}
//#endregion
export { Page as default };

//# sourceMappingURL=page-Bdj1mhhW.js.map