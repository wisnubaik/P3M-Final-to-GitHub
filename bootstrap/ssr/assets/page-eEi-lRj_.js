import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { n as RISET_CATEGORY_LABELS, t as RISET_CATEGORIES } from "./riset-entries-DmGd4G5u.js";
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/riset-entries/page.tsx
/** Halaman publik yang menampilkan tiap kategori. buat tombol "Lihat di situs". */
var PUBLIC_HREF = {
	"penelitian-internal": "/penelitian/internal",
	"penelitian-eksternal": "/penelitian/eksternal",
	"penelitian-unggulan": "/penelitian/unggulan",
	"pkm-internal": "/pkm/internal",
	"pkm-eksternal": "/pkm/eksternal",
	"pkm-unggulan": "/pkm/unggulan"
};
/**
* Editor data Penelitian & PkM per judul.
*
* Yang diubah di sini LANGSUNG mengubah halaman publik: jumlah judul,
* total nominal, grafik tren, dan isi tabelnya semua dihitung ulang dari
* baris-baris ini. Jadi kalau ada koreksi data, cukup edit di sini, * nggak perlu menyentuh kode atau meng-upload ulang file apa pun.
*/
function Page() {
	const [category, setCategory] = useState("penelitian-internal");
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs("p", {
			className: "text-sm text-[var(--color-graphite)] mb-4 max-w-[680px]",
			children: [
				"Data yang ",
				/* @__PURE__ */ jsx("b", { children: "dipublikasikan" }),
				" di halaman Penelitian & PkM. Perubahan di sini otomatis memperbarui grafik, jumlah judul, total nominal, dan tabel di situs. Berkas dokumen aslinya tidak ditampilkan di situs publik. kelola melalui sistem dokumen internal institusi. ",
				/* @__PURE__ */ jsx("b", { children: "Data Internal P3M-PNM" }),
				" adalah arsip situs lama yang hanya-baca, bukan tempat unggah dokumen tahunan."
			]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap gap-2 mb-6",
			children: RISET_CATEGORIES.map((c) => /* @__PURE__ */ jsx("button", {
				onClick: () => setCategory(c),
				className: `text-sm font-medium px-3 py-2 border transition-colors ${category === c ? "bg-[var(--color-absolute-zero)] text-white border-[var(--color-absolute-zero)]" : "text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"}`,
				children: RISET_CATEGORY_LABELS[c]
			}, c))
		}),
		/* @__PURE__ */ jsx(ResourceEditor, {
			hasPublished: true,
			apiPath: "/api/admin/riset-entries",
			listPath: `/api/admin/riset-entries?category=${category}`,
			publicHref: PUBLIC_HREF[category],
			title: RISET_CATEGORY_LABELS[category],
			extraFields: { category },
			tableFields: [
				"year",
				"title",
				"leader",
				"member1",
				"member2",
				"funding"
			],
			filters: [{
				key: "year",
				label: "Tahun"
			}],
			sortKeys: [{
				key: "year",
				dir: "desc"
			}, {
				key: "order",
				dir: "asc"
			}],
			fields: [
				{
					key: "year",
					label: "Tahun (4 digit, mis. 2025)",
					required: true
				},
				{
					key: "title",
					label: "Judul penelitian / pengabdian",
					type: "textarea",
					required: true
				},
				{
					key: "leader",
					label: "Ketua (dosen, tampil paling atas)",
					required: true
				},
				{
					key: "member1",
					label: "Anggota 1"
				},
				{
					key: "member2",
					label: "Anggota 2"
				},
				{
					key: "funding",
					label: "Jumlah pendanaan (rupiah, angka saja)",
					type: "number",
					display: "currency"
				},
				{
					key: "order",
					label: "Urutan dalam tahun",
					type: "number"
				}
			]
		}, category)
	] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=page-eEi-lRj_.js.map