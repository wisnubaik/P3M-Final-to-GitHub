import { n as useRouter, r as useSearchParams } from "./navigation-95f8aNj8.js";
import { n as useToast, r as cmsFetch } from "./Toast-CstCxzCF.js";
import { r as useOptionalAdminSession } from "./AdminSessionContext-HUu7NNpo.js";
import { n as formatTanggal } from "./format-tanggal-DhCED5FK.js";
import { t as ConfirmDialog } from "./ConfirmDialog-BrdWjo9Z.js";
import { t as ActionDialog } from "./ActionDialog-CNXrKzgk.js";
import { t as PblText } from "./PblText-CJA4XxCk.js";
import { Suspense, useEffect, useRef, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { AnimatePresence, motion } from "framer-motion";
//#region resources/js/components/admin/ResourceEditor.tsx
/** Format satu sel tabel sesuai `display` di FieldDef-nya. */
function formatCell(field, value) {
	const raw = String(value ?? "");
	if (field.type === "date") return formatTanggal(raw) || "—";
	if (field.display === "currency") {
		const n = Number(value);
		if (!raw.trim() || Number.isNaN(n)) return "—";
		return n === 0 ? "—" : "Rp " + new Intl.NumberFormat("id-ID").format(n);
	}
	return raw;
}
/**
* Editor CRUD generik. dipakai buat semua jenis konten (Pengumuman, Riset
* Grup, Dokumen, dst). Cukup kasih `apiPath` (mis. "/api/admin/announcements")
* dan daftar field-nya, komponen ini otomatis render tabel + form
* tambah/edit/hapus yang manggil API route yang sama.
*/
function ResourceEditor(props) {
	return /* @__PURE__ */ jsx(Suspense, {
		fallback: /* @__PURE__ */ jsx("div", {
			className: "text-sm text-[var(--color-graphite)]",
			children: "Memuat..."
		}),
		children: /* @__PURE__ */ jsx(ResourceEditorInner, { ...props })
	});
}
function ResourceEditorInner({ apiPath, listPath, fields, title, hasOrder = true, publicHref, extraFields, defaultUploadVisibility = "private", hasPublished = false, flagEmptyField, tableFields, filters, sortKeys, canCreate = true, canDelete = true }) {
	const { showToast } = useToast();
	const router = useRouter();
	const editIdFromUrl = useSearchParams().get("edit");
	const [autoOpenedFor, setAutoOpenedFor] = useState(null);
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(true);
	const [editing, setEditing] = useState(null);
	const [fieldErrors, setFieldErrors] = useState({});
	const [formError, setFormError] = useState("");
	const [saving, setSaving] = useState(false);
	const [confirmDeleteId, setConfirmDeleteId] = useState(null);
	const [uploadVisibility, setUploadVisibility] = useState(defaultUploadVisibility);
	const loadController = useRef(null);
	const [reordering, setReordering] = useState(false);
	const [showTrash, setShowTrash] = useState(false);
	const [confirmPermanentId, setConfirmPermanentId] = useState(null);
	const [permanentBusy, setPermanentBusy] = useState(false);
	const isSuperadmin = useOptionalAdminSession()?.role === "SUPERADMIN";
	const [uploadingKey, setUploadingKey] = useState(null);
	const modalRef = useRef(null);
	const firstFieldRef = useRef(null);
	const openTriggerRef = useRef(null);
	function withTrashParam(url, trash) {
		const sep = url.includes("?") ? "&" : "?";
		return trash ? `${url}${sep}trash=1` : url;
	}
	async function load() {
		try {
			loadController.current?.abort();
			const controller = new AbortController();
			loadController.current = controller;
			setLoading(true);
			const res = await cmsFetch(withTrashParam(listPath ?? apiPath, showTrash), { signal: controller.signal });
			if (res.ok) setItems(await res.json());
			else showToast("Gagal memuat data.", "error");
			setLoading(false);
		} catch (error) {
			if (error.name !== "AbortError") showToast("Permintaan gagal. Periksa koneksi lalu coba lagi.", "error");
		} finally {
			setLoading(false);
		}
	}
	useEffect(() => {
		load();
	}, [
		apiPath,
		listPath,
		showTrash
	]);
	useEffect(() => {
		if (!editIdFromUrl || loading || items.length === 0) return;
		if (autoOpenedFor === editIdFromUrl) return;
		const target = items.find((i) => i.id === editIdFromUrl);
		if (target) openEdit(target);
		else showToast("Data yang dituju tidak ditemukan. Kemungkinan sudah dihapus.", "error");
		setAutoOpenedFor(editIdFromUrl);
		router.replace(window.location.pathname, { scroll: false });
	}, [
		editIdFromUrl,
		loading,
		items
	]);
	useEffect(() => {
		if (!editing) return;
		function onKey(e) {
			if (e.key === "Escape") closeModal();
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [editing]);
	useEffect(() => {
		if (editing) firstFieldRef.current?.focus();
		else openTriggerRef.current?.focus();
	}, [Boolean(editing)]);
	function handleModalKeyDown(e) {
		if (e.key !== "Tab" || !modalRef.current) return;
		const focusable = modalRef.current.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex=\"-1\"])");
		if (focusable.length === 0) return;
		const first = focusable[0];
		const last = focusable[focusable.length - 1];
		if (e.shiftKey && document.activeElement === first) {
			e.preventDefault();
			last.focus();
		} else if (!e.shiftKey && document.activeElement === last) {
			e.preventDefault();
			first.focus();
		}
	}
	function emptyForm() {
		const obj = { ...extraFields };
		if (hasPublished && obj.published === void 0) obj.published = true;
		fields.forEach((f) => {
			if (obj[f.key] !== void 0) return;
			obj[f.key] = f.type === "boolean" ? false : f.type === "number" ? 0 : "";
		});
		return obj;
	}
	function openNew(e) {
		openTriggerRef.current = e.currentTarget;
		setFieldErrors({});
		setFormError("");
		setEditing(emptyForm());
	}
	function openEdit(item, e) {
		openTriggerRef.current = e?.currentTarget ?? null;
		setFieldErrors({});
		setFormError("");
		setEditing(item);
	}
	function closeModal() {
		if (saving) return;
		setEditing(null);
	}
	function validate(data) {
		const errs = {};
		fields.forEach((f) => {
			if (!f.required) return;
			const val = data[f.key];
			if (f.type === "number") {
				if (val === "" || val === null || val === void 0 || Number.isNaN(Number(val))) errs[f.key] = "Wajib diisi angka.";
			} else if (f.type !== "boolean") {
				if (!String(val ?? "").trim()) errs[f.key] = "Wajib diisi.";
			}
		});
		return errs;
	}
	async function save() {
		try {
			if (!editing || saving) return;
			const errs = validate(editing);
			setFieldErrors(errs);
			if (Object.keys(errs).length > 0) {
				setFormError("Ada isian wajib yang belum lengkap. cek yang ditandai merah.");
				return;
			}
			setFormError("");
			setSaving(true);
			const isNew = !editing.id;
			const url = isNew ? apiPath : `${apiPath}/${editing.id}`;
			const method = isNew ? "POST" : "PUT";
			const body = { ...editing };
			delete body.id;
			delete body.createdAt;
			delete body.updatedAt;
			delete body.deletedAt;
			if (apiPath === "/api/admin/quick-access") delete body.accent;
			if (apiPath === "/api/admin/hub-cards") delete body.accentName;
			const res = await cmsFetch(url, {
				method,
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(body)
			});
			setSaving(false);
			if (!res.ok) {
				const data = await res.json().catch(() => ({}));
				setFormError(data.error ?? "Gagal menyimpan. Periksa kembali isian formulir.");
				return;
			}
			setEditing(null);
			showToast(isNew ? "Berhasil ditambahkan." : "Perubahan disimpan.");
			load();
		} catch (error) {
			if (error.name !== "AbortError") setFormError("Jaringan gagal. Draft tetap tersimpan di formulir.");
		} finally {
			setSaving(false);
		}
	}
	async function handleFileUpload(key, file) {
		try {
			if (!editing) return;
			setUploadingKey(key);
			const form = new FormData();
			form.append("file", file);
			form.append("visibility", uploadVisibility);
			const res = await cmsFetch("/api/admin/upload", {
				method: "POST",
				body: form
			});
			setUploadingKey(null);
			if (!res.ok) {
				const err = await res.json().catch(() => ({}));
				showToast(err.error ?? "Gagal upload file.", "error");
				return;
			}
			const { url } = await res.json();
			setEditing((prev) => prev ? {
				...prev,
				[key]: url
			} : prev);
			showToast("File berhasil di-upload.");
		} catch (error) {
			if (error.name !== "AbortError") showToast("Permintaan gagal. Periksa koneksi lalu coba lagi.", "error");
		} finally {
			setUploadingKey(null);
		}
	}
	/** Unggah beberapa gambar sekaligus, lalu tambahkan ke akhir daftar galeri. */
	async function handleGalleryUpload(key, files) {
		try {
			if (!editing) return;
			setUploadingKey(key);
			const terunggah = [];
			let gagal = 0;
			for (const file of Array.from(files)) {
				const form = new FormData();
				form.append("file", file);
				form.append("visibility", uploadVisibility);
				const res = await cmsFetch("/api/admin/upload", {
					method: "POST",
					body: form
				});
				if (!res.ok) {
					gagal += 1;
					continue;
				}
				const { url } = await res.json();
				terunggah.push(url);
			}
			setUploadingKey(null);
			if (terunggah.length) setEditing((prev) => {
				if (!prev) return prev;
				const lama = String(prev[key] ?? "").split("\n").map((x) => x.trim()).filter(Boolean);
				return {
					...prev,
					[key]: [...lama, ...terunggah].join("\n")
				};
			});
			if (gagal) showToast(`${gagal} gambar gagal diunggah.`, "error");
			else if (terunggah.length) showToast(`${terunggah.length} gambar ditambahkan.`);
		} catch (error) {
			if (error.name !== "AbortError") showToast("Permintaan gagal. Periksa koneksi lalu coba lagi.", "error");
		} finally {
			setUploadingKey(null);
		}
	}
	/** Hapus atau geser satu gambar di dalam galeri. */
	function ubahGaleri(key, index, aksi) {
		setEditing((prev) => {
			if (!prev) return prev;
			const daftar = String(prev[key] ?? "").split("\n").map((x) => x.trim()).filter(Boolean);
			if (aksi === "hapus") daftar.splice(index, 1);
			else {
				const tujuan = aksi === "kiri" ? index - 1 : index + 1;
				if (tujuan < 0 || tujuan >= daftar.length) return prev;
				[daftar[index], daftar[tujuan]] = [daftar[tujuan], daftar[index]];
			}
			return {
				...prev,
				[key]: daftar.join("\n")
			};
		});
	}
	async function remove(id) {
		try {
			const res = await cmsFetch(`${apiPath}/${id}`, { method: "DELETE" });
			setConfirmDeleteId(null);
			if (!res.ok) {
				const err = await res.json().catch(() => ({}));
				showToast(err.error ?? "Gagal menghapus item ini.", "error");
				return;
			}
			showToast("Item dipindah ke Sampah.");
			load();
		} catch (error) {
			if (error.name !== "AbortError") showToast("Permintaan gagal. Periksa koneksi lalu coba lagi.", "error");
		}
	}
	async function restore(id) {
		try {
			const res = await cmsFetch(`${apiPath}/${id}`, { method: "PATCH" });
			if (!res.ok) {
				const err = await res.json().catch(() => ({}));
				showToast(err.error ?? "Gagal memulihkan item ini.", "error");
				return;
			}
			showToast("Item dipulihkan.");
			load();
		} catch (error) {
			if (error.name !== "AbortError") showToast("Permintaan gagal. Periksa koneksi lalu coba lagi.", "error");
		}
	}
	async function permanentDelete(id) {
		try {
			const res = await cmsFetch(`${apiPath}/${id}?permanent=1`, { method: "DELETE" });
			setConfirmPermanentId(null);
			if (!res.ok) {
				const err = await res.json().catch(() => ({}));
				showToast(err.error ?? "Gagal menghapus permanen.", "error");
				return;
			}
			showToast("Item dihapus permanen.");
			load();
		} catch (error) {
			if (error.name !== "AbortError") showToast("Permintaan gagal. Periksa koneksi lalu coba lagi.", "error");
		}
	}
	async function move(index, direction) {
		try {
			if (reordering) return;
			const target = index + direction;
			if (target < 0 || target >= filteredItems.length) return;
			const a = filteredItems[index];
			const b = filteredItems[target];
			const aOrder = a.order;
			const bOrder = b.order;
			setReordering(true);
			const res = await cmsFetch("/api/admin/reorder", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					resource: apiPath.split("/").pop(),
					items: direction === -1 ? [{
						id: b.id,
						order: bOrder
					}, {
						id: a.id,
						order: aOrder
					}] : [{
						id: a.id,
						order: aOrder
					}, {
						id: b.id,
						order: bOrder
					}]
				})
			});
			if (!res.ok) {
				const data = await res.json();
				showToast(data.error || "Gagal mengubah urutan.", "error");
				return;
			}
			load();
		} catch (error) {
			if (error.name !== "AbortError") showToast("Permintaan gagal. Periksa koneksi lalu coba lagi.", "error");
		} finally {
			setReordering(false);
		}
	}
	const [search, setSearch] = useState("");
	const [filterValues, setFilterValues] = useState({});
	const [adminPage, setAdminPage] = useState(1);
	const ADMIN_PER_PAGE = 20;
	const activeFilters = Object.entries(filterValues).filter(([, v]) => v !== "");
	const adaFilterAktif = activeFilters.length > 0;
	const tableCols = tableFields ? tableFields.map((k) => fields.find((f) => f.key === k)).filter(Boolean) : fields.slice(0, 4);
	const sortedItems = sortKeys?.length ? [...items].sort((x, y) => {
		for (const k of sortKeys) {
			const cmp = String(x[k.key] ?? "").localeCompare(String(y[k.key] ?? ""), "id", { numeric: true });
			if (cmp !== 0) return k.dir === "desc" ? -cmp : cmp;
		}
		return 0;
	}) : hasOrder ? [...items].sort((x, y) => Number(x.order ?? 0) - Number(y.order ?? 0)) : items;
	const resetPage = () => setAdminPage(1);
	const q = search.trim().toLowerCase();
	const filteredItems = sortedItems.filter((item) => {
		const lolosFilter = activeFilters.every(([key, val]) => String(item[key] ?? "") === val);
		const lolosCari = !q || fields.some((f) => String(item[f.key] ?? "").toLowerCase().includes(q));
		return lolosFilter && lolosCari;
	});
	/** Pilihan tiap filter. dari `options` kalau ada, kalau tidak dari data. */
	/**
	* Pilihan sebuah filter dibatasi oleh filter SEBELUMNYA yang sudah aktif.
	* Tanpa ini, memilih halaman "semhas" lalu kelompok milik halaman lain
	* menghasilkan nol data tanpa penjelasan. persis jebakan yang membuat
	* pengguna mengira datanya hilang.
	*/
	function filterOptions(f) {
		if (f.options) return f.options;
		const urutan = filters ?? [];
		const posisi = urutan.findIndex((x) => x.key === f.key);
		const pembatas = urutan.slice(0, posisi < 0 ? 0 : posisi).map((x) => [x.key, filterValues[x.key]]).filter(([, v]) => v);
		const sumber = items.filter((i) => pembatas.every(([k, v]) => String(i[k] ?? "") === v));
		return Array.from(new Set(sumber.map((i) => String(i[f.key] ?? "")).filter(Boolean))).sort((a, b) => a.localeCompare(b));
	}
	const bolehReorder = hasOrder && !showTrash && !search.trim() && (!filters?.length || adaFilterAktif);
	const deletingItem = items.find((i) => i.id === confirmDeleteId);
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-between mb-5 gap-3",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "font-display text-xl font-bold text-[var(--color-absolute-zero)]",
				children: title
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex items-center gap-3 shrink-0",
				children: [
					publicHref && !showTrash && /* @__PURE__ */ jsx("a", {
						href: publicHref,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "text-sm font-medium text-[var(--color-cosmic-candy)] hover:underline",
						children: "Lihat di situs ↗"
					}),
					/* @__PURE__ */ jsx("button", {
						onClick: () => setShowTrash((v) => !v),
						className: `text-sm font-medium px-3 py-2 border transition-colors ${showTrash ? "bg-[var(--color-absolute-zero)] text-white border-[var(--color-absolute-zero)]" : "text-[var(--color-graphite)] border-[var(--color-outline-gray)] hover:border-[var(--color-absolute-zero)]"}`,
						children: showTrash ? "← Kembali" : "🗑 Sampah"
					}),
					!showTrash && canCreate && /* @__PURE__ */ jsx("button", {
						onClick: openNew,
						className: "bg-[var(--color-absolute-zero)] text-white text-sm font-semibold px-4 py-2 hover:bg-black transition-colors",
						children: "+ Tambah"
					})
				]
			})]
		}),
		(items.length > 5 || Boolean(filters?.length)) && /* @__PURE__ */ jsxs("div", {
			className: "mb-4",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col md:flex-row md:items-center gap-2",
				children: [
					filters?.map((f) => /* @__PURE__ */ jsxs("select", {
						value: filterValues[f.key] ?? "",
						onChange: (e) => {
							resetPage();
							setFilterValues((prev) => {
								const next = {
									...prev,
									[f.key]: e.target.value
								};
								const urutan = filters ?? [];
								const posisi = urutan.findIndex((x) => x.key === f.key);
								urutan.slice(posisi + 1).forEach((x) => {
									next[x.key] = "";
								});
								return next;
							});
						},
						"aria-label": `Filter ${f.label}`,
						className: "border border-[var(--color-outline-gray)] px-3 py-2 text-sm bg-white focus:outline-none focus:border-[var(--color-absolute-zero)] md:w-44",
						children: [/* @__PURE__ */ jsxs("option", {
							value: "",
							children: ["Semua ", f.label]
						}), filterOptions(f).map((opt) => /* @__PURE__ */ jsx("option", {
							value: opt,
							children: opt
						}, opt))]
					}, f.key)),
					/* @__PURE__ */ jsx("input", {
						value: search,
						onChange: (e) => {
							resetPage();
							setSearch(e.target.value);
						},
						placeholder: "Cari data",
						"aria-label": `Cari di ${title}`,
						className: "flex-1 min-w-0 border border-[var(--color-outline-gray)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)]"
					}),
					(adaFilterAktif || search.trim()) && /* @__PURE__ */ jsx("button", {
						onClick: () => {
							setFilterValues({});
							setSearch("");
						},
						className: "shrink-0 text-sm font-medium px-3 py-2 border border-[var(--color-outline-gray)] text-[var(--color-graphite)] hover:border-[var(--color-absolute-zero)] transition-colors",
						children: "Reset"
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "text-[13px] text-[var(--color-graphite)] mt-2",
				children: [
					"Menampilkan",
					" ",
					/* @__PURE__ */ jsx("strong", {
						className: "text-[var(--color-absolute-zero)]",
						children: filteredItems.length
					}),
					" ",
					"dari ",
					items.length,
					" data",
					filters?.length && !adaFilterAktif ? ", pilih filter dulu kalau ingin mengubah urutan." : ""
				]
			})]
		}),
		loading ? /* @__PURE__ */ jsx("div", {
			className: "text-sm text-[var(--color-graphite)]",
			children: "Memuat..."
		}) : items.length === 0 ? /* @__PURE__ */ jsx("div", {
			className: "text-sm text-[var(--color-graphite)] py-8 text-center border border-dashed border-[var(--color-outline-gray)]",
			children: showTrash ? "Sampah masih kosong." : "Belum ada data."
		}) : filteredItems.length === 0 ? /* @__PURE__ */ jsx("div", {
			className: "text-sm text-[var(--color-graphite)] py-8 text-center border border-dashed border-[var(--color-outline-gray)]",
			children: "Tidak ada data yang cocok dengan penyaringan yang dipilih."
		}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("div", {
			className: "border border-[var(--color-outline-gray)] overflow-x-auto",
			children: /* @__PURE__ */ jsxs("table", {
				className: "w-full text-sm min-w-[720px]",
				children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
					className: "bg-[var(--color-whisper-white)] border-b border-[var(--color-outline-gray)]",
					children: [
						bolehReorder && /* @__PURE__ */ jsx("th", { className: "w-16" }),
						tableCols.map((f) => /* @__PURE__ */ jsx("th", {
							className: "text-left px-4 py-2.5 font-semibold text-[var(--color-graphite)]",
							children: f.label
						}, f.key)),
						/* @__PURE__ */ jsx("th", { className: "sticky right-0 w-28 bg-[var(--color-whisper-white)] shadow-[-6px_0_8px_-6px_rgba(0,0,0,0.12)]" })
					]
				}) }), /* @__PURE__ */ jsx("tbody", { children: filteredItems.map((item, i) => /* @__PURE__ */ jsxs("tr", {
					className: "group border-b border-[var(--color-outline-gray)] last:border-0 hover:bg-[var(--color-whisper-white)]",
					children: [
						bolehReorder && /* @__PURE__ */ jsx("td", {
							className: "px-2 py-2.5 whitespace-nowrap",
							children: /* @__PURE__ */ jsxs("div", {
								className: "flex flex-col gap-0.5",
								children: [/* @__PURE__ */ jsx("button", {
									onClick: () => move(i, -1),
									disabled: i === 0 || reordering,
									"aria-label": `Naikkan urutan ${String(item[fields[0]?.key] ?? "")}`,
									className: "text-[var(--color-graphite)] disabled:opacity-25 hover:text-[var(--color-absolute-zero)] leading-none text-[11px]",
									children: "▲"
								}), /* @__PURE__ */ jsx("button", {
									onClick: () => move(i, 1),
									disabled: i === filteredItems.length - 1 || reordering,
									"aria-label": `Turunkan urutan ${String(item[fields[0]?.key] ?? "")}`,
									className: "text-[var(--color-graphite)] disabled:opacity-25 hover:text-[var(--color-absolute-zero)] leading-none text-[11px]",
									children: "▼"
								})]
							})
						}),
						tableCols.map((f, fi) => /* @__PURE__ */ jsxs("td", {
							className: `px-4 py-2.5 text-[var(--color-absolute-zero)] max-w-[260px] ${f.preview === "pbl-text" ? "min-w-[220px] whitespace-normal align-top" : "truncate"}`,
							children: [
								fi === 0 && hasPublished && item.published === false && /* @__PURE__ */ jsx("span", {
									className: "inline-block bg-[var(--color-gold-100)] text-[var(--color-gold-700)] text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 mr-2 align-middle",
									children: "Draft"
								}),
								fi === 0 && flagEmptyField && !item[flagEmptyField] && /* @__PURE__ */ jsx("span", {
									className: "inline-block bg-[var(--color-rose-600)]/10 text-[var(--color-rose-600)] text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 mr-2 align-middle",
									children: "Belum ada link"
								}),
								f.preview === "pbl-text" ? /* @__PURE__ */ jsx(PblText, {
									text: String(item[f.key] ?? ""),
									label: f.label
								}, String(item[f.key] ?? "")) : formatCell(f, item[f.key])
							]
						}, f.key)),
						/* @__PURE__ */ jsx("td", {
							className: "sticky right-0 bg-white group-hover:bg-[var(--color-whisper-white)] shadow-[-6px_0_8px_-6px_rgba(0,0,0,0.12)] px-4 py-2.5 text-right whitespace-nowrap",
							children: showTrash ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("button", {
								onClick: () => restore(item.id),
								className: "text-[var(--color-teal-600)] font-medium hover:underline mr-3",
								children: "Pulihkan"
							}), isSuperadmin && /* @__PURE__ */ jsx("button", {
								onClick: () => setConfirmPermanentId(item.id),
								className: "text-[var(--color-rose-600)] font-medium hover:underline disabled:opacity-40 disabled:no-underline disabled:cursor-not-allowed",
								children: "Hapus permanen"
							})] }) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("button", {
								onClick: (e) => openEdit(item, e),
								className: "text-[var(--color-absolute-zero)] font-medium hover:underline mr-3",
								children: "Edit"
							}), canDelete && /* @__PURE__ */ jsx("button", {
								onClick: () => setConfirmDeleteId(item.id),
								className: "text-[var(--color-rose-600)] font-medium hover:underline",
								children: "Hapus"
							})] })
						})
					]
				}, item.id)) })]
			})
		}), filteredItems.length > ADMIN_PER_PAGE && /* @__PURE__ */ jsxs("div", {
			className: "flex items-center justify-between px-4 py-3 border-t border-[var(--color-outline-gray)] text-[13px] text-[var(--color-graphite)]",
			children: [/* @__PURE__ */ jsxs("span", { children: [
				"Hal. ",
				/* @__PURE__ */ jsx("strong", {
					className: "text-[var(--color-absolute-zero)]",
					children: adminPage
				}),
				" dari",
				" ",
				Math.ceil(filteredItems.length / ADMIN_PER_PAGE)
			] }), /* @__PURE__ */ jsxs("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ jsx("button", {
					disabled: adminPage <= 1,
					onClick: () => setAdminPage(adminPage - 1),
					className: "px-3 py-1.5 border border-[var(--color-outline-gray)] font-medium disabled:opacity-30 hover:border-[var(--color-absolute-zero)] transition-colors",
					children: "Sebelumnya"
				}), /* @__PURE__ */ jsx("button", {
					disabled: adminPage >= Math.ceil(filteredItems.length / ADMIN_PER_PAGE),
					onClick: () => setAdminPage(adminPage + 1),
					className: "px-3 py-1.5 border border-[var(--color-outline-gray)] font-medium disabled:opacity-30 hover:border-[var(--color-absolute-zero)] transition-colors",
					children: "Berikutnya"
				})]
			})]
		})] }),
		/* @__PURE__ */ jsx(AnimatePresence, { children: editing && /* @__PURE__ */ jsx(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			transition: { duration: .15 },
			className: "fixed inset-0 bg-black/40 grid place-items-center z-50 p-5",
			onClick: closeModal,
			children: /* @__PURE__ */ jsxs(motion.div, {
				initial: {
					opacity: 0,
					scale: .96,
					y: 8
				},
				animate: {
					opacity: 1,
					scale: 1,
					y: 0
				},
				exit: {
					opacity: 0,
					scale: .96,
					y: 8
				},
				transition: {
					duration: .18,
					ease: [
						.16,
						1,
						.3,
						1
					]
				},
				ref: modalRef,
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "resource-editor-title",
				onKeyDown: handleModalKeyDown,
				className: "bg-white w-full max-w-[480px] p-6 max-h-[85vh] overflow-y-auto",
				onClick: (e) => e.stopPropagation(),
				children: [
					/* @__PURE__ */ jsx("h3", {
						id: "resource-editor-title",
						className: "font-display font-bold text-lg text-[var(--color-absolute-zero)] mb-4",
						children: editing.id ? "Edit item" : "Tambah item"
					}),
					fields.some((f) => [
						"file",
						"image",
						"gallery"
					].includes(f.type ?? "")) && /* @__PURE__ */ jsxs("label", {
						className: "block text-sm mt-4",
						children: ["Akses berkas unggahan ", /* @__PURE__ */ jsxs("select", {
							value: uploadVisibility,
							onChange: (e) => setUploadVisibility(e.target.value),
							children: [/* @__PURE__ */ jsx("option", {
								value: "private",
								children: "Internal — perlu login"
							}), /* @__PURE__ */ jsx("option", {
								value: "public",
								children: "Publik — saat konten dipublikasikan"
							})]
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "flex flex-col gap-3",
						children: fields.map((f, idx) => {
							const inputId = `field-${f.key}`;
							const err = fieldErrors[f.key];
							return /* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsxs("label", {
									htmlFor: inputId,
									className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1",
									children: [f.label, f.required && /* @__PURE__ */ jsx("span", {
										className: "text-[var(--color-rose-600)]",
										children: " *"
									})]
								}),
								f.type === "gallery" ? (() => {
									const daftar = String(editing[f.key] ?? "").split("\n").map((x) => x.trim()).filter(Boolean);
									return /* @__PURE__ */ jsxs("div", { children: [
										daftar.length > 0 && /* @__PURE__ */ jsx("ul", {
											className: "grid grid-cols-3 sm:grid-cols-4 gap-2 mb-3",
											children: daftar.map((src, gi) => /* @__PURE__ */ jsxs("li", {
												className: "relative border border-[var(--color-outline-gray)] bg-[var(--color-whisper-white)]",
												children: [/* @__PURE__ */ jsx("img", {
													src,
													alt: `Gambar ${gi + 1}`,
													className: "w-full aspect-[4/3] object-cover"
												}), /* @__PURE__ */ jsxs("div", {
													className: "flex border-t border-[var(--color-outline-gray)]",
													children: [
														/* @__PURE__ */ jsx("button", {
															type: "button",
															onClick: () => ubahGaleri(f.key, gi, "kiri"),
															disabled: gi === 0,
															title: "Geser ke kiri",
															"aria-label": `Geser gambar ${gi + 1} ke kiri`,
															className: "flex-1 py-1 text-[13px] text-[var(--color-graphite)] hover:bg-white disabled:opacity-30",
															children: "←"
														}),
														/* @__PURE__ */ jsx("button", {
															type: "button",
															onClick: () => ubahGaleri(f.key, gi, "hapus"),
															title: "Hapus gambar",
															"aria-label": `Hapus gambar ${gi + 1}`,
															className: "flex-1 py-1 text-[13px] font-medium text-[var(--color-rose-600)] border-x border-[var(--color-outline-gray)] hover:bg-white",
															children: "Hapus"
														}),
														/* @__PURE__ */ jsx("button", {
															type: "button",
															onClick: () => ubahGaleri(f.key, gi, "kanan"),
															disabled: gi === daftar.length - 1,
															title: "Geser ke kanan",
															"aria-label": `Geser gambar ${gi + 1} ke kanan`,
															className: "flex-1 py-1 text-[13px] text-[var(--color-graphite)] hover:bg-white disabled:opacity-30",
															children: "→"
														})
													]
												})]
											}, src + gi))
										}),
										/* @__PURE__ */ jsxs("label", {
											className: "inline-flex cursor-pointer items-center bg-[var(--color-absolute-zero)] text-white text-sm font-semibold px-4 py-2 hover:bg-black transition-colors",
											children: [uploadingKey === f.key ? "Mengunggah..." : daftar.length ? "Tambah gambar" : "Pilih gambar", /* @__PURE__ */ jsx("input", {
												type: "file",
												multiple: true,
												accept: "image/*",
												className: "sr-only",
												disabled: uploadingKey === f.key,
												onChange: (e) => {
													if (e.target.files?.length) handleGalleryUpload(f.key, e.target.files);
													e.target.value = "";
												}
											})]
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-[12px] text-[var(--color-graphite)] mt-2",
											children: daftar.length ? `${daftar.length} gambar. Urutan di sini menentukan urutan tampil di situs.` : "Belum ada gambar. Beberapa berkas dapat dipilih sekaligus."
										})
									] });
								})() : f.type === "file" || f.type === "image" ? /* @__PURE__ */ jsxs("div", { children: [f.type === "image" && editing[f.key] ? /* @__PURE__ */ jsx("img", {
									src: String(editing[f.key]),
									alt: "",
									className: "w-24 h-24 object-cover border border-[var(--color-outline-gray)] mb-2"
								}) : f.type === "file" && editing[f.key] ? /* @__PURE__ */ jsx("a", {
									href: String(editing[f.key]),
									target: "_blank",
									rel: "noopener noreferrer",
									className: "block text-[13px] text-[var(--color-cosmic-candy)] hover:underline mb-2 truncate",
									children: String(editing[f.key])
								}) : null, /* @__PURE__ */ jsxs("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ jsx("input", {
										id: inputId,
										value: String(editing[f.key] ?? ""),
										onChange: (e) => setEditing({
											...editing,
											[f.key]: e.target.value
										}),
										placeholder: "URL, atau upload file →",
										"aria-invalid": Boolean(err),
										"aria-describedby": err ? `${inputId}-error` : void 0,
										className: `flex-1 min-w-0 border px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)] ${err ? "border-[var(--color-rose-600)]" : "border-[var(--color-outline-gray)]"}`
									}), /* @__PURE__ */ jsxs("label", {
										className: "shrink-0 cursor-pointer bg-[var(--color-whisper-white)] border border-[var(--color-outline-gray)] text-sm font-medium px-3 py-2 hover:border-[var(--color-absolute-zero)] transition-colors",
										children: [uploadingKey === f.key ? "..." : "Upload", /* @__PURE__ */ jsx("input", {
											type: "file",
											className: "sr-only",
											accept: f.type === "image" ? "image/*" : ".pdf,.docx,.xlsx,.pptx,image/*",
											disabled: uploadingKey === f.key,
											onChange: (e) => {
												const file = e.target.files?.[0];
												if (file) handleFileUpload(f.key, file);
												e.target.value = "";
											}
										})]
									})]
								})] }) : f.type === "readonly" ? /* @__PURE__ */ jsx("p", {
									className: "text-sm font-medium text-[var(--color-absolute-zero)] border border-[var(--color-outline-gray)] bg-[var(--color-whisper-white)] px-3 py-2",
									children: String(editing[f.key] ?? "—")
								}) : f.optionsBy && (f.optionsBy.map[String(editing[f.optionsBy.field] ?? "")] ?? []).length === 0 ? /* @__PURE__ */ jsx("p", {
									className: "text-[13px] text-[var(--color-graphite)] border border-dashed border-[var(--color-outline-gray)] px-3 py-2.5",
									children: String(editing[f.optionsBy.field] ?? "") ? "Halaman ini belum memakai pembagian bagian, jadi tidak ada judul periode yang perlu dipilih." : "Pilih halaman terlebih dahulu untuk melihat judul periode yang tersedia."
								}) : f.type === "combobox" ? (() => {
									const pilihan = Array.from(new Set(items.map((i) => String(i[f.key] ?? "").trim()).filter(Boolean))).sort((a, b) => a.localeCompare(b));
									const nilai = String(editing[f.key] ?? "");
									const manual = nilai !== "" && !pilihan.includes(nilai);
									const bentrok = manual && pilihan.some((o) => o.toLowerCase() === nilai.trim().toLowerCase());
									return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("select", {
										id: inputId,
										value: manual ? "__lainnya__" : nilai,
										onChange: (e) => setEditing({
											...editing,
											[f.key]: e.target.value === "__lainnya__" ? " " : e.target.value
										}),
										"aria-invalid": Boolean(err),
										className: `w-full border px-3 py-2 text-sm bg-white focus:outline-none focus:border-[var(--color-absolute-zero)] ${err ? "border-[var(--color-rose-600)]" : "border-[var(--color-outline-gray)]"}`,
										children: [
											/* @__PURE__ */ jsx("option", {
												value: "",
												children: "— pilih —"
											}),
											pilihan.map((opt) => /* @__PURE__ */ jsx("option", {
												value: opt,
												children: opt
											}, opt)),
											/* @__PURE__ */ jsx("option", {
												value: "__lainnya__",
												children: "Lainnya (ketik sendiri)"
											})
										]
									}), manual && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("input", {
										type: "text",
										autoFocus: true,
										value: nilai.trimStart(),
										onChange: (e) => setEditing({
											...editing,
											[f.key]: e.target.value
										}),
										placeholder: "Tulis nilai baru",
										className: "w-full border border-[var(--color-outline-gray)] px-3 py-2 text-sm mt-2 focus:outline-none focus:border-[var(--color-absolute-zero)]"
									}), bentrok && /* @__PURE__ */ jsx("p", {
										className: "text-[13px] text-[var(--color-rose-600)] mt-1.5",
										children: "Nilai ini sudah tersedia pada daftar pilihan. Gunakan pilihan yang sudah ada agar penyaringan tetap konsisten."
									})] })] });
								})() : f.type === "select" ? /* @__PURE__ */ jsxs("select", {
									id: inputId,
									ref: idx === 0 ? firstFieldRef : void 0,
									value: String(editing[f.key] ?? ""),
									onChange: (e) => setEditing({
										...editing,
										[f.key]: e.target.value
									}),
									"aria-invalid": Boolean(err),
									"aria-describedby": err ? `${inputId}-error` : void 0,
									className: `w-full border px-3 py-2 text-sm bg-white focus:outline-none focus:border-[var(--color-absolute-zero)] ${err ? "border-[var(--color-rose-600)]" : "border-[var(--color-outline-gray)]"}`,
									children: [/* @__PURE__ */ jsx("option", {
										value: "",
										children: "— pilih —"
									}), (f.optionsBy ? f.optionsBy.map[String(editing[f.optionsBy.field] ?? "")] ?? [] : f.options ?? []).map((opt) => /* @__PURE__ */ jsx("option", {
										value: opt,
										children: opt
									}, opt))]
								}) : f.type === "boolean" ? /* @__PURE__ */ jsx("input", {
									id: inputId,
									type: "checkbox",
									checked: Boolean(editing[f.key]),
									onChange: (e) => setEditing({
										...editing,
										[f.key]: e.target.checked
									})
								}) : f.type === "textarea" ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("textarea", {
									id: inputId,
									ref: idx === 0 ? firstFieldRef : void 0,
									value: String(editing[f.key] ?? ""),
									onChange: (e) => setEditing({
										...editing,
										[f.key]: e.target.value
									}),
									placeholder: f.placeholder,
									rows: f.preview === "pbl-text" ? 5 : 3,
									"aria-invalid": Boolean(err),
									"aria-describedby": err ? `${inputId}-error` : void 0,
									className: `w-full border px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)] ${err ? "border-[var(--color-rose-600)]" : "border-[var(--color-outline-gray)]"}`
								}), f.preview === "pbl-text" && String(editing[f.key] ?? "").trim() && /* @__PURE__ */ jsxs("div", {
									className: "mt-2 bg-[var(--color-whisper-white)] p-3",
									children: [/* @__PURE__ */ jsx("p", {
										className: "mb-2 text-xs font-semibold text-[var(--color-graphite)]",
										children: "Pratinjau"
									}), /* @__PURE__ */ jsx(PblText, {
										text: String(editing[f.key]),
										label: f.label
									}, String(editing[f.key]))]
								})] }) : /* @__PURE__ */ jsx("input", {
									id: inputId,
									ref: idx === 0 ? firstFieldRef : void 0,
									type: f.type === "number" ? "number" : f.type === "date" || f.type === "time" ? f.type : "text",
									value: String(editing[f.key] ?? ""),
									onChange: (e) => setEditing({
										...editing,
										[f.key]: f.type === "number" ? Number(e.target.value) : e.target.value
									}),
									placeholder: f.placeholder,
									"aria-invalid": Boolean(err),
									"aria-describedby": err ? `${inputId}-error` : void 0,
									className: `w-full border px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)] ${err ? "border-[var(--color-rose-600)]" : "border-[var(--color-outline-gray)]"}`
								}),
								err && /* @__PURE__ */ jsx("p", {
									id: `${inputId}-error`,
									className: "text-[12px] text-[var(--color-rose-600)] mt-1",
									children: err
								})
							] }, f.key);
						})
					}),
					hasPublished && /* @__PURE__ */ jsxs("label", {
						className: "flex items-center gap-2 mt-4 pt-4 border-t border-[var(--color-outline-gray)] cursor-pointer",
						children: [/* @__PURE__ */ jsx("input", {
							type: "checkbox",
							checked: editing.published !== false,
							onChange: (e) => setEditing({
								...editing,
								published: e.target.checked
							})
						}), /* @__PURE__ */ jsx("span", {
							className: "text-[13px] text-[var(--color-graphite)]",
							children: editing.published !== false ? "Dipublikasikan. langsung tampil di situs" : "Draft. disimpan tapi belum tampil di situs"
						})]
					}),
					formError && /* @__PURE__ */ jsx("div", {
						className: "text-sm text-[var(--color-rose-600)] mt-3",
						children: formError
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex gap-3 mt-5",
						children: [/* @__PURE__ */ jsx("button", {
							onClick: save,
							disabled: saving,
							className: "bg-[var(--color-absolute-zero)] text-white text-sm font-semibold px-4 py-2 hover:bg-black transition-colors disabled:opacity-50",
							children: saving ? "Menyimpan..." : "Simpan"
						}), /* @__PURE__ */ jsx("button", {
							onClick: closeModal,
							disabled: saving,
							className: "text-sm font-medium text-[var(--color-graphite)] px-4 py-2 hover:bg-[var(--color-whisper-white)] transition-colors disabled:opacity-50",
							children: "Batal"
						})]
					})
				]
			})
		}) }),
		/* @__PURE__ */ jsx(ConfirmDialog, {
			open: Boolean(confirmDeleteId),
			title: "Pindahkan ke Sampah?",
			message: deletingItem ? `"${String(deletingItem[fields[0]?.key] ?? "Item")}" akan disembunyikan dari situs dan dipindah ke Sampah. Masih bisa dipulihkan kapan saja.` : "Item ini akan dipindah ke Sampah dan masih bisa dipulihkan.",
			confirmLabel: "Pindah ke Sampah",
			danger: false,
			onConfirm: () => confirmDeleteId && remove(confirmDeleteId),
			onCancel: () => setConfirmDeleteId(null)
		}),
		/* @__PURE__ */ jsx(ActionDialog, {
			open: Boolean(confirmPermanentId),
			tier: 2,
			title: "Hapus permanen?",
			consequences: [
				"Data ini akan hilang selamanya dan tidak bisa dikembalikan lewat Sampah.",
				"Data yang pernah diubah atau ditambahkan lewat CMS juga tidak bisa dikembalikan lewat seed.",
				"Kalau ragu, biarkan saja di Sampah: data di Sampah tidak tampil di situs."
			],
			confirmLabel: "Hapus permanen",
			busy: permanentBusy,
			onConfirm: async () => {
				if (!confirmPermanentId) return;
				setPermanentBusy(true);
				await permanentDelete(confirmPermanentId);
				setPermanentBusy(false);
			},
			onCancel: () => setConfirmPermanentId(null)
		})
	] });
}
//#endregion
export { ResourceEditor as t };

//# sourceMappingURL=ResourceEditor-DXQXpV8k.js.map