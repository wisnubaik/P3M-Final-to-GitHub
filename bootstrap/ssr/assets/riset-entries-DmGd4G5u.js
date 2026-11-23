//#region resources/js/lib/riset-entries.ts
/** Kunci kategori. harus sama persis dengan kolom `category` di RisetEntry. */
var RISET_CATEGORIES = [
	"penelitian-internal",
	"penelitian-eksternal",
	"penelitian-unggulan",
	"pkm-internal",
	"pkm-eksternal",
	"pkm-unggulan"
];
/** Label manusiawi tiap kategori. dipakai di panel admin & judul tabel. */
var RISET_CATEGORY_LABELS = {
	"penelitian-internal": "Penelitian Internal",
	"penelitian-eksternal": "Penelitian Eksternal",
	"penelitian-unggulan": "Penelitian Unggulan",
	"pkm-internal": "PkM Internal",
	"pkm-eksternal": "PkM Eksternal",
	"pkm-unggulan": "PkM Unggulan"
};
/**
* Rekap jumlah judul & total nominal per tahun, urut tahun menaik.
* Dihitung dari entri yang sama dengan yang tampil di tabel. jadi angka
* di kartu rekap, grafik, dan tabel dijamin nggak pernah beda.
*/
function summarizeByYear(entries) {
	const map = /* @__PURE__ */ new Map();
	for (const e of entries) {
		const cur = map.get(e.year) ?? {
			year: e.year,
			count: 0,
			funding: 0
		};
		cur.count += 1;
		cur.funding += e.funding;
		map.set(e.year, cur);
	}
	return Array.from(map.values()).sort((a, b) => a.year.localeCompare(b.year));
}
/** Ubah rekap tahunan jadi titik-titik grafik tren (jumlah judul per tahun). */
function trendFromSummary(summary) {
	return summary.map((s) => ({
		year: s.year,
		value: s.count
	}));
}
//#endregion
export { trendFromSummary as i, RISET_CATEGORY_LABELS as n, summarizeByYear as r, RISET_CATEGORIES as t };

//# sourceMappingURL=riset-entries-DmGd4G5u.js.map