import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/kegiatan/page.tsx
/**
* Kegiatan P3M beserta dokumentasi fotonya, tampil sebagai kartu bergambar
* di /informasi/kegiatan.
*
* Foto diisi sebagai daftar alamat berkas, satu per baris. Unggah berkasnya
* lebih dulu lewat kolom unggah di resource mana pun, lalu salin alamat
* hasilnya ke sini. Cara ini dipilih agar satu kegiatan bisa memuat banyak
* foto tanpa perlu tabel terpisah.
*/
function Page() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
		className: "text-sm text-[var(--color-graphite)] mb-5 max-w-[680px]",
		children: [
			"Kegiatan yang ditampilkan di halaman ",
			/* @__PURE__ */ jsx("b", { children: "/informasi/kegiatan" }),
			", lengkap dengan dokumentasi fotonya. Kegiatan terbaru sebaiknya diberi urutan paling kecil agar tampil di atas.",
			/* @__PURE__ */ jsx("br", {}),
			/* @__PURE__ */ jsx("br", {}),
			"Dokumentasi foto diunggah langsung lewat tombol pada formulir. Beberapa berkas dapat dipilih sekaligus, dan urutannya dapat digeser atau dihapus per gambar."
		]
	}), /* @__PURE__ */ jsx(ResourceEditor, {
		hasPublished: true,
		hasOrder: true,
		apiPath: "/api/admin/kegiatan",
		listPath: "/api/admin/kegiatan",
		publicHref: "/informasi/kegiatan",
		title: "Kegiatan",
		tableFields: [
			"judul",
			"tanggal",
			"tempat"
		],
		fields: [
			{
				key: "judul",
				label: "Judul kegiatan",
				type: "textarea",
				required: true
			},
			{
				key: "tanggalMulai",
				label: "Tanggal mulai",
				type: "date"
			},
			{
				key: "tanggalSelesai",
				label: "Tanggal selesai (kosongkan jika satu hari)",
				type: "date"
			},
			{
				key: "tempat",
				label: "Tempat pelaksanaan"
			},
			{
				key: "narasumber",
				label: "Narasumber"
			},
			{
				key: "ringkasan",
				label: "Ringkasan kegiatan",
				type: "textarea"
			},
			{
				key: "foto",
				label: "Dokumentasi foto",
				type: "gallery"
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

//# sourceMappingURL=page-iMvyiswx.js.map