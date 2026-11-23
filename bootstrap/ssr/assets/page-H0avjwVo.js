import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/monev-slot/page.tsx
var ACARA = [{
	value: "monev",
	label: "Monev"
}, {
	value: "semhas",
	label: "Seminar Hasil"
}];
var JURUSAN = [
	{
		value: "adbis",
		label: "Administrasi Bisnis"
	},
	{
		value: "akuntansi",
		label: "Akuntansi"
	},
	{
		value: "teknik",
		label: "Teknik"
	}
];
var SESI = [{
	value: "penelitian",
	label: "Penelitian"
}, {
	value: "pkm",
	label: "Pengabdian kepada Masyarakat"
}];
function Page() {
	const [acara, setAcara] = useState("monev");
	const [jurusan, setJurusan] = useState("adbis");
	const [sesi, setSesi] = useState("penelitian");
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs("p", {
			className: "text-sm text-[var(--color-graphite)] mb-4 max-w-[680px]",
			children: [
				"Jadwal paparan Monev yang ditampilkan sebagai tabel di halaman publik",
				" ",
				/* @__PURE__ */ jsx("b", { children: "/layanan/monev" }),
				". Perubahan di sini otomatis memperbarui tampilan situs."
			]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap gap-2 mb-4",
			children: ACARA.map((a) => /* @__PURE__ */ jsx("button", {
				onClick: () => setAcara(a.value),
				className: `text-sm font-semibold px-4 py-2 border transition-colors ${acara === a.value ? "bg-[var(--color-absolute-zero)] text-white border-[var(--color-absolute-zero)]" : "text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"}`,
				children: a.label
			}, a.value))
		}),
		/* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap gap-2 mb-4",
			children: JURUSAN.map((j) => /* @__PURE__ */ jsx("button", {
				onClick: () => setJurusan(j.value),
				className: `text-sm font-medium px-3 py-2 border transition-colors ${jurusan === j.value ? "bg-[var(--color-absolute-zero)] text-white border-[var(--color-absolute-zero)]" : "text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"}`,
				children: j.label
			}, j.value))
		}),
		/* @__PURE__ */ jsx("div", {
			className: "flex gap-2 mb-6",
			children: SESI.map((s) => /* @__PURE__ */ jsx("button", {
				onClick: () => setSesi(s.value),
				className: `text-sm font-medium px-3 py-2 border transition-colors ${sesi === s.value ? "bg-[var(--color-absolute-zero)] text-white border-[var(--color-absolute-zero)]" : "text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"}`,
				children: s.label
			}, s.value))
		}),
		/* @__PURE__ */ jsx(ResourceEditor, {
			hasPublished: true,
			apiPath: "/api/admin/monev-slot",
			listPath: `/api/admin/monev-slot?acara=${acara}&jurusan=${jurusan}&sesi=${sesi}`,
			publicHref: acara === "semhas" ? "/layanan/semhas" : "/layanan/monev#monev-2026",
			title: `Jadwal ${ACARA.find((a) => a.value === acara)?.label} - ${JURUSAN.find((j) => j.value === jurusan)?.label} - ${SESI.find((s) => s.value === sesi)?.label}`,
			extraFields: {
				acara,
				jurusan,
				sesi
			},
			tableFields: [
				"tanggal",
				"mulai",
				"selesai",
				"nama",
				"prodi"
			],
			sortKeys: [{
				key: "tanggal",
				dir: "asc"
			}, {
				key: "order",
				dir: "asc"
			}],
			filters: [{
				key: "tanggal",
				label: "Tanggal"
			}],
			fields: [
				{
					key: "jurusan",
					label: "Jurusan",
					type: "select",
					options: JURUSAN.map((j) => j.value),
					required: true
				},
				{
					key: "sesi",
					label: "Sesi",
					type: "select",
					options: ["penelitian", "pkm"],
					required: true
				},
				{
					key: "tanggal",
					label: "Tanggal paparan",
					type: "date"
				},
				{
					key: "mulai",
					label: "Jam mulai",
					type: "time",
					required: true
				},
				{
					key: "selesai",
					label: "Jam selesai",
					type: "time",
					required: true
				},
				{
					key: "nama",
					label: "Nama pemakalah",
					required: true
				},
				{
					key: "prodi",
					label: "Program studi",
					type: "combobox",
					required: true
				},
				{
					key: "order",
					label: "Urutan tampil",
					type: "number"
				}
			]
		}, `${acara}-${jurusan}-${sesi}`)
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=page-H0avjwVo.js.map