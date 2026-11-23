import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/acara-periode/page.tsx
/**
* Keterangan periode Monev & Seminar Hasil yang tampil di bagian atas
* halaman publiknya. Isi kolom `acara` harus "monev" atau "semhas".
*/
function Page() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("p", {
		className: "text-sm text-[var(--color-graphite)] mb-5 max-w-[680px]",
		children: [
			"Judul, tanggal, dan tempat pelaksanaan yang tampil di atas jadwal pada halaman",
			" ",
			/* @__PURE__ */ jsx("b", { children: "/layanan/monev" }),
			" dan ",
			/* @__PURE__ */ jsx("b", { children: "/layanan/semhas" }),
			". Perbarui setiap kali satu periode selesai dilaksanakan.",
			/* @__PURE__ */ jsx("br", {}),
			/* @__PURE__ */ jsx("br", {}),
			"Setiap acara memiliki tepat satu baris, sehingga barisnya tidak dapat ditambah maupun dihapus. Kolom ",
			/* @__PURE__ */ jsx("b", { children: "Acara" }),
			" dan ",
			/* @__PURE__ */ jsx("b", { children: "Judul periode" }),
			" ditampilkan sebagai keterangan dan tidak dapat diubah, karena keduanya menentukan bagian mana pada halaman publik yang membaca baris ini. Yang dapat diperbarui adalah tanggal, tempat, dan keterangan pelaksanaannya."
		]
	}), /* @__PURE__ */ jsx(ResourceEditor, {
		canCreate: false,
		canDelete: false,
		hasPublished: true,
		apiPath: "/api/admin/acara-periode",
		listPath: "/api/admin/acara-periode",
		title: "Periode Acara",
		tableFields: [
			"acara",
			"judul",
			"tanggalMulai",
			"tanggalSelesai"
		],
		fields: [
			{
				key: "acara",
				label: "Acara",
				type: "readonly"
			},
			{
				key: "judul",
				label: "Judul periode",
				type: "readonly"
			},
			{
				key: "tanggalMulai",
				label: "Tanggal mulai",
				type: "date",
				required: true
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
				key: "keterangan",
				label: "Keterangan tambahan",
				type: "textarea"
			}
		]
	})] });
}
//#endregion
export { Page as default };

//# sourceMappingURL=page-DwWd2ahL.js.map