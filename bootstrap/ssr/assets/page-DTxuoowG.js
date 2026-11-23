import { n as useToast, r as cmsFetch } from "./Toast-CstCxzCF.js";
import { n as ROUTE_OPTIONS } from "./nav-config-IwlQODy6.js";
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/hero/page.tsx
var FIELD_LABELS = [
	{
		key: "badge",
		label: "Badge (pill kecil di atas judul)"
	},
	{
		key: "titleText",
		label: "Judul utama"
	},
	{
		key: "titleItalicWord",
		label: "Kata yang di-italic (harus persis salah satu kata dari judul, boleh kosong)"
	},
	{
		key: "lead",
		label: "Paragraf lead (di bawah judul)",
		type: "textarea"
	},
	{
		key: "ctaPrimaryLabel",
		label: "Label tombol 1"
	},
	{
		key: "ctaPrimaryHref",
		label: "Link tombol 1",
		type: "select"
	},
	{
		key: "ctaSecondaryLabel",
		label: "Label tombol 2"
	},
	{
		key: "ctaSecondaryHref",
		label: "Link tombol 2",
		type: "select"
	}
];
function HeroAdminPage() {
	const { showToast } = useToast();
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	useEffect(() => {
		cmsFetch("/api/admin/hero").then((r) => {
			if (!r.ok) throw new Error("Gagal memuat");
			return r.json();
		}).then((d) => {
			setData(d);
			setLoading(false);
		}).catch(() => {
			showToast("Gagal memuat data Hero.", "error");
			setLoading(false);
		});
	}, []);
	async function save() {
		try {
			if (!data) return;
			setSaving(true);
			const res = await cmsFetch("/api/admin/hero", {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(Object.fromEntries(FIELD_LABELS.map((f) => [f.key, data[f.key]])))
			});
			setSaving(false);
			if (!res.ok) {
				const err = await res.json().catch(() => ({}));
				showToast(err.error ?? "Gagal menyimpan.", "error");
				return;
			}
			showToast("Hero beranda berhasil diperbarui.");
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
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between mb-1",
				children: [/* @__PURE__ */ jsx("h1", {
					className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)]",
					children: "Hero Beranda"
				}), /* @__PURE__ */ jsx("a", {
					href: "/",
					target: "_blank",
					rel: "noopener noreferrer",
					className: "text-sm font-medium text-[var(--color-cosmic-candy)] hover:underline",
					children: "Lihat di situs ↗"
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-sm text-[var(--color-graphite)] mb-6",
				children: "Konten section paling atas halaman Beranda: badge, judul besar, paragraf, dan 2 tombol CTA."
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "text-[13px] text-[var(--color-graphite)] mb-6 border-l-2 border-[var(--color-outline-gray)] pl-3",
				children: [
					/* @__PURE__ */ jsx("b", { children: "Aturan tombol:" }),
					" label harus sesuai isi halaman tujuannya, dan tujuannya harus tetap benar sepanjang tahun. Jangan pakai label seperti “Submit proposal” kalau halaman tujuannya bukan formulir. Tautan formulir yang hanya berlaku per periode dipasang di menu",
					" ",
					/* @__PURE__ */ jsx("b", { children: "Tautan Pengusulan" }),
					". Kalau label memuat tahun (mis. “Buka panduan 2026”), perbarui setiap tahun."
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
					rows: 3,
					value: data[f.key],
					onChange: (e) => setData({
						...data,
						[f.key]: e.target.value
					}),
					className: "w-full border border-[var(--color-outline-gray)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)]"
				}) : f.type === "select" ? /* @__PURE__ */ jsxs("select", {
					id: f.key,
					value: data[f.key],
					onChange: (e) => setData({
						...data,
						[f.key]: e.target.value
					}),
					className: "w-full border border-[var(--color-outline-gray)] px-3 py-2 text-sm bg-white focus:outline-none focus:border-[var(--color-absolute-zero)]",
					children: [
						/* @__PURE__ */ jsx("option", {
							value: "",
							children: "Pilih halaman"
						}),
						ROUTE_OPTIONS.map((r) => /* @__PURE__ */ jsxs("option", {
							value: r.href,
							children: [
								r.label,
								" (",
								r.href,
								")"
							]
						}, r.href)),
						data[f.key] && !ROUTE_OPTIONS.some((r) => r.href === data[f.key]) && /* @__PURE__ */ jsxs("option", {
							value: data[f.key],
							children: [data[f.key], " (tidak dikenali)"]
						})
					]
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
				disabled: saving,
				className: "mt-6 bg-[var(--color-absolute-zero)] text-white text-sm font-semibold px-5 py-2.5 hover:bg-black transition-colors disabled:opacity-50",
				children: saving ? "Menyimpan..." : "Simpan perubahan"
			})
		]
	});
}
//#endregion
export { HeroAdminPage as default };

//# sourceMappingURL=page-DTxuoowG.js.map