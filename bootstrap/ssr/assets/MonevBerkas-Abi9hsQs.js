import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/lib/monev-content.ts
/** Label formal tiap jenis berkas. */
var JENIS_BERKAS = {
	pdf: "Dokumen PDF",
	docx: "Dokumen Word",
	xlsx: "Lembar kerja Excel",
	pptx: "Presentasi",
	link: "Kumpulan berkas"
};
/**
* Bagian besar halaman /layanan/monev. Judulnya dipakai apa adanya sebagai
* pilihan "Judul periode" di Admin -> Dokumen, sehingga penempatan sebuah
* dokumen ditentukan lewat panel admin, bukan lewat daftar judul kelompok
* yang dipatok di kode.
*
* `grup` hanya cadangan untuk dokumen lama yang kolom penempatannya masih
* kosong, supaya tidak ada berkas yang hilang dari halaman.
*/
var MONEV_BAGIAN = [
	{
		id: "indikator-penilaian",
		judul: "Indikator Penilaian",
		grup: ["Indikator Penilaian"]
	},
	{
		id: "monev-2026",
		judul: "Monev 2026",
		grup: ["Dokumen dan Data Pendukung Monev 2026"]
	},
	{
		id: "monitoring-dan-evaluasi",
		judul: "Monitoring dan Evaluasi",
		grup: [
			"Dokumen dan Data Pendukung Monev BIMA",
			"Berita Acara Monev BIMA",
			"Berita Acara Monev Penelitian",
			"Berita Acara Monev Penelitian Unggulan",
			"Berita Acara Monev PkM",
			"Berita Acara Monev PkM Unggulan",
			"Surat Keputusan Direktur Penugasan Tim Reviewer Monev",
			"Rekap Penilaian dan Luaran Monev",
			"Dokumentasi Kegiatan Monev",
			"Dokumentasi Laporan Progres",
			"Evaluasi Program Dana Padanan (Matching Fund) Tahun 2024"
		]
	}
];
/**
* Bagian halaman /layanan/semhas. Urutannya penting: bagian pertama
* dirender SETELAH tabel jadwal (berkas pendukung pelaksanaan), bagian
* kedua jadi seksi tersendiri di bawahnya (arsip dokumen).
*/
var SEMHAS_BAGIAN = [{
	id: "jadwal-tim-reviewer",
	judul: "Jadwal Tim Reviewer Seminar Hasil Penelitian Kompetitif Internal"
}, {
	id: "dokumen-seminar-hasil",
	judul: "Dokumen Seminar Hasil"
}];
//#endregion
//#region resources/js/components/ui/MonevBerkas.tsx
/**
* Daftar berkas satu bagian halaman Monev.
*
* Baris bergaris, bukan grid kartu. Dengan judul rata kiri di satu kolom
* lurus, mata bisa memindai ke bawah tanpa melompat antar kotak. penting
* karena judul berkas di sini panjang dan mirip satu sama lain
* ("Berita Acara Monev PkM 2022" vs "… 2021").
*
* Jenis berkas ditulis dengan kata, bukan singkatan teknis: pembaca umum
* tidak perlu tahu istilah XLSX atau LINK.
*/
function MonevBerkas({ sections }) {
	if (sections.length === 0) return null;
	return /* @__PURE__ */ jsx("div", {
		className: "grid md:grid-cols-2 gap-x-12 gap-y-9",
		children: sections.map((sec, si) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
			className: "text-[13px] font-semibold text-[var(--color-graphite)] pb-2 border-b-2 border-[var(--color-absolute-zero)]",
			children: sec.title
		}), /* @__PURE__ */ jsx("ul", { children: sec.items.map((item, idx) => {
			const ada = !!item.href && item.href.trim() !== "" && item.href !== "#";
			const jenis = JENIS_BERKAS[item.kind] ?? "Berkas";
			const isi = /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("span", {
				className: "min-w-0",
				children: [/* @__PURE__ */ jsx("span", {
					className: "block text-[15px] font-medium leading-snug text-[var(--color-absolute-zero)]",
					children: item.name
				}), /* @__PURE__ */ jsxs("span", {
					className: "block text-[13px] text-[var(--color-graphite)] mt-0.5",
					children: [
						jenis,
						item.year && ` · ${item.year}`,
						!ada && " · belum tersedia"
					]
				})]
			}), /* @__PURE__ */ jsx("span", {
				"aria-hidden": true,
				className: ada ? "shrink-0 self-center text-[13px] font-medium text-[var(--color-cosmic-candy)] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" : "shrink-0 self-center text-[13px] text-[var(--color-silver-mist)]",
				children: ada ? "Buka" : "—"
			})] });
			const kelas = "flex items-start justify-between gap-5 py-3.5 border-b border-[var(--color-outline-gray)]";
			return /* @__PURE__ */ jsx("li", { children: ada ? /* @__PURE__ */ jsx("a", {
				href: item.href,
				target: "_blank",
				rel: "noopener noreferrer",
				className: `group ${kelas} -mx-3 px-3 hover:bg-[var(--color-whisper-white)] focus-visible:bg-[var(--color-whisper-white)] focus-visible:outline-2 focus-visible:outline-[var(--color-cosmic-candy)] transition-colors`,
				children: isi
			}) : /* @__PURE__ */ jsx("div", {
				className: `${kelas} opacity-60`,
				children: isi
			}) }, `${sec.title}-${idx}-${item.name}`);
		}) })] }, `${si}-${sec.title}`))
	});
}
//#endregion
export { MONEV_BAGIAN as n, SEMHAS_BAGIAN as r, MonevBerkas as t };

//# sourceMappingURL=MonevBerkas-Abi9hsQs.js.map