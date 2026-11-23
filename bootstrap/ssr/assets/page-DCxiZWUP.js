import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/tautan-pengusulan/page.tsx
/**
* Tautan formulir pengusulan proposal. Semua tautan yang dipublikasikan di
* sini tampil di kotak "Pengusulan dibuka" di beranda, tepat di bawah Hero.
* Tidak ada tautan terbit = kotaknya tidak tampil sama sekali.
*/
function Page() {
	return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
		className: "text-sm text-[var(--color-graphite)] mb-5 max-w-[680px] flex flex-col gap-3",
		children: [
			/* @__PURE__ */ jsxs("p", { children: [
				"Tautan formulir ",
				/* @__PURE__ */ jsx("b", { children: "pengusulan proposal" }),
				" yang sedang dibuka, misalnya Google Form usulan penelitian atau PkM per batch. Tautan yang ",
				/* @__PURE__ */ jsx("b", { children: "dipublikasikan" }),
				" tampil di kotak",
				" ",
				/* @__PURE__ */ jsx("b", { children: "“Pengusulan dibuka”" }),
				" di beranda, tepat di bawah Hero."
			] }),
			/* @__PURE__ */ jsxs("p", { children: [
				"Begitu periode pengusulan ",
				/* @__PURE__ */ jsx("b", { children: "ditutup" }),
				", hapus centang ",
				/* @__PURE__ */ jsx("b", { children: "Dipublikasikan" }),
				". Kotaknya hilang dari beranda tanpa perlu menghapus data. Tulis periodenya di judul supaya jelas, contoh:",
				" ",
				/* @__PURE__ */ jsx("i", { children: "Usulan Penelitian Internal 2026 Batch 2" }),
				"."
			] }),
			/* @__PURE__ */ jsxs("p", {
				className: "text-[13px] border-l-2 border-[var(--color-outline-gray)] pl-3",
				children: [
					"Bukan tempatnya untuk tautan lain: formulir ",
					/* @__PURE__ */ jsx("b", { children: "luaran" }),
					" dipasang di",
					" ",
					/* @__PURE__ */ jsx("b", { children: "Kelola Dokumen Informasi" }),
					" (halaman Luaran), sedangkan info seperti bukti bayar pajak atau laporan keuangan disampaikan lewat ",
					/* @__PURE__ */ jsx("b", { children: "Kelola Pengumuman" }),
					"."
				]
			})
		]
	}), /* @__PURE__ */ jsx(ResourceEditor, {
		hasPublished: true,
		hasOrder: true,
		apiPath: "/api/admin/tautan-pengusulan",
		publicHref: "/",
		title: "Tautan Pengusulan",
		tableFields: ["label", "href"],
		fields: [
			{
				key: "label",
				label: "Judul tautan (tampil sebagai tombol)",
				required: true,
				placeholder: "Usulan Penelitian Internal 2026 Batch 2"
			},
			{
				key: "href",
				label: "Alamat formulir",
				required: true,
				placeholder: "https://forms.gle/..."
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

//# sourceMappingURL=page-DCxiZWUP.js.map