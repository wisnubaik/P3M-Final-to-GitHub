import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/asesmen/page.tsx
/**
* Pelaksanaan asesmen lapangan akreditasi. Dipisah dari Kelola Periode
* Acara karena bentuk datanya memang beda: asesmen tidak punya tempat,
* keterangan, maupun rentang tanggal, dan bisa berulang untuk program
* studi yang berbeda-beda.
*/
function Page() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
		className: "text-sm text-[var(--color-graphite)] mb-5 max-w-[680px]",
		children: [
			"Program studi dan tanggal pelaksanaan asesmen lapangan yang tampil di halaman",
			" ",
			/* @__PURE__ */ jsx("b", { children: "/layanan/asesmen" }),
			". Tambahkan satu baris setiap kali ada asesmen program studi lain; yang terbaru ditampilkan paling atas."
		]
	}), /* @__PURE__ */ jsx(ResourceEditor, {
		hasPublished: true,
		hasOrder: true,
		apiPath: "/api/admin/asesmen",
		listPath: "/api/admin/asesmen",
		publicHref: "/layanan/asesmen",
		title: "Asesmen Lapangan",
		tableFields: ["prodi", "tanggal"],
		fields: [
			{
				key: "prodi",
				label: "Program studi",
				type: "combobox",
				required: true
			},
			{
				key: "tanggal",
				label: "Tanggal asesmen",
				type: "date",
				required: true
			},
			{
				key: "order",
				label: "Urutan tampil",
				type: "number"
			}
		]
	})] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=page-DGINy1AU.js.map