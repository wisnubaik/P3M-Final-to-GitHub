import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/pengumuman/page.tsx
function Page() {
	return /* @__PURE__ */ jsx(ResourceEditor, {
		hasPublished: true,
		flagEmptyField: "href",
		apiPath: "/api/admin/announcements",
		publicHref: "/informasi/pengumuman",
		title: "Pengumuman",
		fields: [
			{
				key: "num",
				label: "Nomor",
				required: true
			},
			{
				key: "tahun",
				label: "Tahun"
			},
			{
				key: "title",
				label: "Judul",
				required: true
			},
			{
				key: "badge",
				label: "Badge",
				required: true
			},
			{
				key: "kind",
				label: "Jenis file",
				type: "select",
				options: ["pdf", "docx"],
				required: true
			},
			{
				key: "href",
				label: "File dokumen (opsional)",
				type: "file"
			},
			{
				key: "urgent",
				label: "Tenggat waktu (urgent)",
				type: "boolean"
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

//# sourceMappingURL=page-BTmw3GRQ.js.map