import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/dokumen-layanan/page.tsx
function Page() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
		className: "text-sm text-[var(--color-graphite)] mb-5 max-w-[640px]",
		children: [
			"Halaman ini mengelola dokumen untuk sub-menu di bawah menu ",
			/* @__PURE__ */ jsx("b", { children: "Layanan" }),
			": Monev, Semhas, Kekayaan Intelektual, Panduan, dan Asesmen. Dokumen untuk menu Informasi dikelola terpisah di ",
			/* @__PURE__ */ jsx("b", { children: "Kelola Dokumen Informasi" }),
			".",
			/* @__PURE__ */ jsx("br", {}),
			/* @__PURE__ */ jsx("br", {}),
			/* @__PURE__ */ jsx("b", { children: "Judul kelompok" }),
			" adalah judul sub-bagian di halaman itu, sedangkan",
			" ",
			/* @__PURE__ */ jsx("b", { children: "Judul periode" }),
			" menentukan di bagian mana halaman tujuan dokumennya ditampilkan."
		]
	}), /* @__PURE__ */ jsx(ResourceEditor, {
		hasPublished: true,
		flagEmptyField: "href",
		apiPath: "/api/admin/documents",
		listPath: "/api/admin/documents?sections=monev,semhas,ki,panduan,asesmen",
		publicHref: "/repository",
		title: "Dokumen Layanan",
		filters: [{
			key: "section",
			label: "Halaman",
			options: [
				"monev",
				"semhas",
				"ki",
				"panduan",
				"asesmen"
			]
		}, {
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
				options: [
					"monev",
					"semhas",
					"ki",
					"panduan",
					"asesmen"
				]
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
				key: "category",
				label: "Judul periode - menentukan bagian halaman tempat dokumen ini ditampilkan",
				type: "select",
				required: true,
				optionsBy: {
					field: "section",
					map: {
						monev: [
							"Indikator Penilaian",
							"Monev 2026",
							"Monitoring dan Evaluasi"
						],
						semhas: ["Jadwal Tim Reviewer Seminar Hasil Penelitian Kompetitif Internal", "Dokumen Seminar Hasil"],
						ki: [],
						panduan: [],
						asesmen: []
					}
				}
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

//# sourceMappingURL=page-q53bKnbo.js.map