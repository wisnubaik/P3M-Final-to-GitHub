import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/tim/page.tsx
function Page() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
		className: "text-sm text-[var(--color-graphite)] mb-5 max-w-[600px]",
		children: [
			/* @__PURE__ */ jsx("b", { children: "Foto" }),
			": upload langsung atau tempel URL foto. Kalau kosong, halaman otomatis fallback ke kotak berisi inisial. ",
			/* @__PURE__ */ jsx("b", { children: "Detail" }),
			": format JSON array pasangan, contoh:",
			" ",
			/* @__PURE__ */ jsx("code", { children: `[["NIDN","0017038905"],["Email","nama@pnm.ac.id"]]` })
		]
	}), /* @__PURE__ */ jsx(ResourceEditor, {
		hasPublished: true,
		apiPath: "/api/admin/staff",
		publicHref: "/hubungi",
		title: "Tim P3M",
		fields: [
			{
				key: "role",
				label: "Jabatan (contoh: Kepala P3M)",
				required: true
			},
			{
				key: "name",
				label: "Nama lengkap",
				required: true
			},
			{
				key: "initial",
				label: "Inisial (fallback, contoh: AP)",
				required: true
			},
			{
				key: "photoUrl",
				label: "Foto",
				type: "image"
			},
			{
				key: "details",
				label: "Detail (JSON array)",
				type: "textarea",
				required: true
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

//# sourceMappingURL=page-BDyFD4ZJ.js.map