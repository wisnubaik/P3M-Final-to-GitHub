//#region resources/js/lib/admin-access.ts
var ROLE_LABEL = {
	SUPERADMIN: "Superadmin",
	ADMIN: "Admin"
};
/** Awalan alamat halaman admin yang hanya boleh dibuka superadmin. */
var SUPERADMIN_ONLY_PAGES = [
	"/admin/pengaturan",
	"/admin/hero",
	"/admin/beranda",
	"/admin/quick-access",
	"/admin/hub-cards",
	"/admin/profil",
	"/admin/kelola-akun",
	"/admin/statistik"
];
function isSuperadminOnlyPage(pathname) {
	return SUPERADMIN_ONLY_PAGES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
function canOpenPage(role, pathname) {
	return role === "SUPERADMIN" || !isSuperadminOnlyPage(pathname);
}
function requiredSetup(a) {
	if (a.mustChangePassword) return "password";
	return null;
}
function isActivatedSuperadmin(a) {
	return a.role === "SUPERADMIN" && a.isActive && requiredSetup(a) === null;
}
/** Berapa akun lain yang diuraikan satu per satu di pesan (sisanya diringkas). */
var MAX_LISTED_SUPERADMINS = 5;
function describeOtherSuperadmin(a, now) {
	const step = requiredSetup(a);
	if (!a.isActive) return step ? `${a.email}: akun nonaktif dan belum pernah ganti password. Aktifkan kembali, lalu minta orangnya login dan mengganti password.` : `${a.email}: akun nonaktif. Klik "Aktifkan kembali" pada akun ini.`;
	return a.tempPasswordExpiresAt != null && new Date(a.tempPasswordExpiresAt) < now ? `${a.email}: password sementara sudah kedaluwarsa. Klik "Reset password" pada akun ini, berikan password barunya langsung kepada orangnya, lalu minta ia login dan mengganti password.` : `${a.email}: belum mengganti password sementaranya (masih berlaku). Minta orangnya login dan mengganti password.`;
}
/**
* Langkah yang harus dilakukan supaya ada superadmin lain yang bisa masuk.
* `others` = semua superadmin SELAIN akun yang mau dinonaktifkan/dihapus.
* Dipakai server (pesan penolakan) dan halaman Kelola Akun (keterangan di
* samping tombol yang dimatikan), supaya keduanya selalu sama.
*/
function superadminNextSteps(others, now = /* @__PURE__ */ new Date()) {
	const supers = others.filter((o) => o.role === "SUPERADMIN");
	if (supers.some(isActivatedSuperadmin)) return "Daftar akun baru saja berubah dan kini sudah ada superadmin lain yang bisa masuk. Muat ulang halaman, lalu ulangi aksi ini.";
	const rows = supers;
	if (rows.length === 0) return "Belum ada superadmin lain. Buat dulu lewat tombol \"+ Tambah akun\" (pilih role Superadmin), berikan password sementaranya langsung kepada orangnya, lalu minta ia login dan mengganti password. Setelah itu, ulangi aksi ini.";
	const lines = rows.slice(0, MAX_LISTED_SUPERADMINS).map((a) => `• ${describeOtherSuperadmin(a, now)}`);
	if (rows.length > MAX_LISTED_SUPERADMINS) lines.push(`• dan ${rows.length - MAX_LISTED_SUPERADMINS} superadmin lain yang juga belum bisa dipakai masuk.`);
	return "Superadmin lain yang ada belum bisa dipakai masuk:\n" + lines.join("\n") + "\nSetelah salah satunya selesai aktivasi, ulangi aksi ini.";
}
//#endregion
export { superadminNextSteps as i, canOpenPage as n, isActivatedSuperadmin as r, ROLE_LABEL as t };

//# sourceMappingURL=admin-access-CbLO31hR.js.map