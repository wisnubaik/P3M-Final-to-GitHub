//#region resources/js/lib/api-error.ts
var ApiError = class extends Error {
	status;
	constructor(status, message) {
		super(message);
		this.status = status;
	}
};
function invalid(message) {
	throw new ApiError(400, message);
}
function object(value, keys, label) {
	if (!value || typeof value !== "object" || Array.isArray(value)) invalid(`${label} tidak valid.`);
	const item = value;
	if (Object.keys(item).some((key) => !keys.includes(key)) || keys.some((key) => !(key in item))) invalid(`Kolom ${label} tidak sesuai.`);
	return item;
}
function text(value, label, required = false, limit = 4e3) {
	if (typeof value !== "string" || value.length > limit) invalid(`${label} harus berupa teks maksimal ${limit} karakter.`);
	const result = value.trim();
	if (required && !result) invalid(`${label} wajib diisi.`);
	return result;
}
function integer(value, label) {
	if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0 || value > 2147483647) invalid(`${label} harus bilangan bulat 0–2147483647.`);
	return value;
}
function boolean(value, label) {
	if (typeof value !== "boolean") invalid(`${label} harus boolean.`);
	return value;
}
/** Whitelist seluruh tingkat JSON; teks selalu dirender oleh React, bukan HTML. */
function validateProfileContent(value) {
	const body = object(value, ["tables"], "isi tabel");
	if (!Array.isArray(body.tables) || body.tables.length > 12) invalid("Maksimal 12 tabel per dokumen.");
	const result = { tables: body.tables.map((raw, index) => {
		const label = `Tabel ${index + 1}`;
		const t = object(raw, [
			"title",
			"caption",
			"intro",
			"note",
			"numeric",
			"headers",
			"rows"
		], label);
		const numeric = boolean(t.numeric, "Jenis tabel");
		if (!Array.isArray(t.headers) || t.headers.length < 2 || t.headers.length > 12) invalid(`${label}: jumlah kolom harus 2–12.`);
		const headers = t.headers.map((h) => text(h, "Judul kolom", true, 300));
		if (numeric && headers.slice(1).some((h, i, all) => !/^(19|20)\d{2}$/.test(h) || i > 0 && Number(h) <= Number(all[i - 1]))) invalid("Tahun harus 1900–2099, berurutan naik, dan tidak berulang.");
		if (!Array.isArray(t.rows) || t.rows.length > 80) invalid(`${label}: maksimal 80 baris.`);
		const rows = t.rows.map((row, rowIndex) => {
			if (!Array.isArray(row) || row.length !== headers.length) invalid(`${label}, baris ${rowIndex + 1}: jumlah sel tidak sesuai kolom.`);
			return row.map((rawCell, col) => {
				if (numeric && col > 0) return rawCell === null ? null : integer(rawCell, `Target ${headers[col]}`);
				const c = object(rawCell, [
					"text",
					"items",
					"ordered"
				], "sel tabel");
				if (!Array.isArray(c.items) || c.items.length > 40) invalid("Maksimal 40 butir daftar dalam satu sel.");
				const result = {
					text: text(c.text, "Isi sel"),
					items: c.items.map((item) => text(item, "Butir daftar", true, 2e3)),
					ordered: boolean(c.ordered, "Penomoran daftar")
				};
				if (!result.text && !result.items.length) invalid(`${label}, baris ${rowIndex + 1}: isi ${headers[col]} wajib diisi.`);
				return result;
			});
		});
		return {
			title: text(t.title, "Subjudul", false, 500),
			caption: text(t.caption, "Nama tabel", true, 500),
			intro: text(t.intro, "Pengantar"),
			note: text(t.note, "Catatan"),
			numeric,
			headers,
			rows
		};
	}) };
	if (new TextEncoder().encode(JSON.stringify(result)).length > 512e3) invalid("Isi tabel terlalu besar.");
	return result;
}
//#endregion
export { validateProfileContent as t };

//# sourceMappingURL=profile-tables-jRqNIgUS.js.map