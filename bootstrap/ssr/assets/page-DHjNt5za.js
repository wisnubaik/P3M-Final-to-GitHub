import { n as useRouter } from "./navigation-95f8aNj8.js";
import { n as useToast, r as cmsFetch } from "./Toast-CstCxzCF.js";
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/pengaturan/page.tsx
var FIELD_LABELS = [
	{
		key: "institution",
		label: "Nama institusi (tampil di TopBar)"
	},
	{
		key: "officeTitle",
		label: "Judul kartu kontak (halaman Hubungi), mis. \"Kantor P3M PNM\""
	},
	{
		key: "officeDescription",
		label: "Deskripsi kartu kontak (halaman Hubungi)",
		type: "textarea"
	},
	{
		key: "email",
		label: "Email"
	},
	{
		key: "phone",
		label: "Telepon"
	},
	{
		key: "fax",
		label: "Fax (boleh kosong)"
	},
	{
		key: "instagram",
		label: "Instagram (mis. @p3m_pnm)"
	},
	{
		key: "address",
		label: "Alamat lengkap",
		type: "textarea"
	},
	{
		key: "mapsUrl",
		label: "Link Google Maps (dibuka saat alamat diklik, boleh kosong)"
	},
	{
		key: "poBox",
		label: "PO BOX (boleh kosong)"
	}
];
function SettingsAdminPage() {
	const { showToast } = useToast();
	const router = useRouter();
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [uploading, setUploading] = useState(false);
	useEffect(() => {
		cmsFetch("/api/admin/settings").then((r) => {
			if (!r.ok) throw new Error("Gagal memuat");
			return r.json();
		}).then((d) => {
			setData({
				...d,
				logoUrl: d.logoUrl ?? "",
				fax: d.fax ?? "",
				poBox: d.poBox ?? "",
				mapsUrl: d.mapsUrl ?? ""
			});
			setLoading(false);
		}).catch(() => {
			showToast("Gagal memuat pengaturan.", "error");
			setLoading(false);
		});
	}, []);
	async function uploadLogo(file) {
		if (![
			"image/png",
			"image/jpeg",
			"image/webp"
		].includes(file.type) || file.size > 2097152 || !file.size) {
			showToast("Pilih logo PNG, JPG, atau WebP dengan ukuran maksimal 2 MiB.", "error");
			return;
		}
		setUploading(true);
		try {
			const form = new FormData();
			form.append("file", file);
			form.append("visibility", "public");
			const res = await cmsFetch("/api/admin/upload", {
				method: "POST",
				body: form
			});
			const result = await res.json();
			if (!res.ok) throw new Error(result.error ?? "Gagal mengunggah logo.");
			if (typeof result.url !== "string" || !/^\/uploads\/[a-zA-Z0-9-]+\.(png|jpg|webp)$/.test(result.url)) throw new Error("Isi berkas harus berupa gambar PNG, JPG, atau WebP.");
			setData((current) => current ? {
				...current,
				logoUrl: result.url
			} : current);
			showToast("Logo terunggah. Klik Simpan perubahan untuk menerapkannya.");
		} catch (error) {
			showToast(error instanceof Error ? error.message : "Gagal mengunggah logo. Coba lagi.", "error");
		} finally {
			setUploading(false);
		}
	}
	async function save() {
		try {
			if (!data || uploading || saving) return;
			setSaving(true);
			const res = await cmsFetch("/api/admin/settings", {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					...Object.fromEntries(FIELD_LABELS.map((f) => [f.key, data[f.key]])),
					logoUrl: data.logoUrl || null
				})
			});
			setSaving(false);
			if (!res.ok) {
				const err = await res.json().catch(() => ({}));
				showToast(err.error ?? "Gagal menyimpan.", "error");
				return;
			}
			showToast("Pengaturan berhasil diperbarui.");
			router.refresh();
		} catch {
			showToast("Jaringan gagal. Isian tetap ada, coba lagi.", "error");
		} finally {
			setSaving(false);
		}
	}
	if (loading) return /* @__PURE__ */ jsx("div", {
		className: "text-sm text-[var(--color-graphite)]",
		children: "Memuat..."
	});
	if (!data) return /* @__PURE__ */ jsx("div", {
		className: "text-sm text-[var(--color-rose-600)]",
		children: "Gagal memuat data."
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "max-w-[560px]",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-1",
				children: "Pengaturan Situs"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-sm text-[var(--color-graphite)] mb-6",
				children: "Info kontak ini dipakai bareng di TopBar, Footer, dan halaman Hubungi Kami. Edit sekali, kepakai di semua tempat."
			}),
			/* @__PURE__ */ jsxs("fieldset", {
				disabled: saving || uploading,
				className: "mb-8 border-b border-[var(--color-outline-gray)] pb-6 disabled:opacity-60",
				children: [
					/* @__PURE__ */ jsx("legend", {
						className: "text-base font-semibold mb-3",
						children: "Logo navigasi"
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col sm:flex-row sm:items-center gap-5 mb-3",
						children: [/* @__PURE__ */ jsx("img", {
							src: data.logoUrl || "/logo/p3m-pnm.png",
							alt: "Pratinjau logo navigasi",
							width: 80,
							height: 80,
							className: "h-20 w-20 object-contain"
						}), /* @__PURE__ */ jsxs("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ jsx("label", {
									htmlFor: "logoFile",
									className: "block text-[13px] font-medium mb-1",
									children: "Ganti logo"
								}),
								/* @__PURE__ */ jsx("input", {
									id: "logoFile",
									type: "file",
									accept: "image/png,image/jpeg,image/webp",
									"aria-describedby": "logoHelp",
									className: "block w-full max-w-full text-sm",
									onChange: (event) => {
										const file = event.target.files?.[0];
										event.target.value = "";
										if (file) uploadLogo(file);
									}
								}),
								/* @__PURE__ */ jsx("p", {
									id: "logoHelp",
									className: "text-xs text-[var(--color-graphite)] mt-2",
									children: "PNG, JPG, atau WebP. Maksimal 2 MiB."
								})
							]
						})]
					}),
					uploading && /* @__PURE__ */ jsx("p", {
						role: "status",
						className: "text-sm",
						children: "Mengunggah logo..."
					}),
					data.logoUrl && /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: () => setData({
							...data,
							logoUrl: ""
						}),
						className: "text-sm underline underline-offset-2",
						children: "Gunakan logo bawaan"
					})
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flex flex-col gap-4",
				children: FIELD_LABELS.map((f) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
					htmlFor: f.key,
					className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1",
					children: f.label
				}), f.type === "textarea" ? /* @__PURE__ */ jsx("textarea", {
					id: f.key,
					rows: 2,
					value: data[f.key],
					onChange: (e) => setData({
						...data,
						[f.key]: e.target.value
					}),
					className: "w-full border border-[var(--color-outline-gray)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)]"
				}) : /* @__PURE__ */ jsx("input", {
					id: f.key,
					value: data[f.key],
					onChange: (e) => setData({
						...data,
						[f.key]: e.target.value
					}),
					className: "w-full border border-[var(--color-outline-gray)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)]"
				})] }, f.key))
			}),
			/* @__PURE__ */ jsx("button", {
				onClick: save,
				disabled: saving || uploading,
				className: "mt-6 bg-[var(--color-absolute-zero)] text-white text-sm font-semibold px-5 py-2.5 hover:bg-black transition-colors disabled:opacity-50",
				children: saving ? "Menyimpan..." : "Simpan perubahan"
			})
		]
	});
}
//#endregion
export { SettingsAdminPage as default };

//# sourceMappingURL=page-DHjNt5za.js.map