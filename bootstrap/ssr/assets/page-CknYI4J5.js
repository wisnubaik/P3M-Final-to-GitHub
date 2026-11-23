import { r as cmsFetch } from "./Toast-CstCxzCF.js";
import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { t as PageMediaEditor } from "./PageMediaEditor-BCULzMYe.js";
import { t as validateProfileContent } from "./profile-tables-jRqNIgUS.js";
import { useCallback, useEffect, useRef, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/components/admin/ProfileTablesEditor.tsx
var inputClass = "w-full border border-zinc-300 bg-white px-[12px] py-[9px] text-sm text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";
var buttonClass = "border border-zinc-300 bg-white px-[12px] py-[8px] text-sm text-zinc-900 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40";
var blankCell = () => ({
	text: "",
	items: [],
	ordered: false
});
var blankTable = () => ({
	title: "",
	caption: "Tabel baru",
	intro: "",
	note: "",
	numeric: false,
	headers: ["Unsur", "Keterangan"],
	rows: [[blankCell(), blankCell()]]
});
var storageKey = "p3m-profile-table-drafts-v1";
function Field({ label, value, onChange, multiline = false }) {
	return /* @__PURE__ */ jsxs("label", {
		className: "block text-sm font-medium text-zinc-800",
		children: [/* @__PURE__ */ jsx("span", {
			className: "mb-[6px] block",
			children: label
		}), multiline ? /* @__PURE__ */ jsx("textarea", {
			className: `${inputClass} min-h-[90px] font-normal`,
			value,
			onChange: (e) => onChange(e.target.value)
		}) : /* @__PURE__ */ jsx("input", {
			className: `${inputClass} font-normal`,
			value,
			onChange: (e) => onChange(e.target.value)
		})]
	});
}
function shift(items, index, direction) {
	const copy = [...items];
	[copy[index], copy[index + direction]] = [copy[index + direction], copy[index]];
	return copy;
}
function ProfileTablesEditor() {
	const [records, setRecords] = useState([]);
	const [drafts, setDrafts] = useState({});
	const [selected, setSelected] = useState("");
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [error, setError] = useState("");
	const [message, setMessage] = useState("");
	const [ready, setReady] = useState(false);
	const [storageWarning, setStorageWarning] = useState("");
	const controller = useRef(null);
	const dirty = Object.keys(drafts).length > 0;
	const load = useCallback(async () => {
		controller.current?.abort();
		const request = new AbortController();
		controller.current = request;
		setLoading(true);
		setError("");
		try {
			const res = await cmsFetch("/api/admin/profile-tables", {
				signal: request.signal,
				cache: "no-store"
			});
			const data = await res.json();
			if (!res.ok) throw new Error(res.status === 401 ? "Sesi berakhir. Login kembali di tab baru; draf di sini tetap ada." : res.status === 403 ? "Editor ini khusus superadmin." : data.error || "Tabel tidak dapat dimuat.");
			if (request.signal.aborted) return;
			setRecords(data);
			setSelected((current) => data.some((item) => item.id === current) ? current : data[0]?.id ?? "");
		} catch (err) {
			if (!request.signal.aborted) setError(err instanceof Error ? err.message : "Jaringan bermasalah. Coba muat ulang.");
		} finally {
			if (!request.signal.aborted) setLoading(false);
		}
	}, []);
	useEffect(() => {
		let active = true;
		async function initialize() {
			await load();
			if (!active) return;
			try {
				const saved = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
				if (saved && typeof saved === "object" && !Array.isArray(saved)) {
					const restored = {};
					for (const [id, value] of Object.entries(saved)) {
						const item = value;
						if (item?.id === id && typeof item.version === "number" && Array.isArray(item.content?.tables)) restored[id] = item;
					}
					setDrafts(restored);
					if (Object.keys(restored).length) setMessage("Draf dari tab ini dipulihkan. Periksa isinya sebelum menyimpan.");
				}
			} catch {
				setStorageWarning("Penyimpanan draf di browser tidak tersedia. Unduh draf sebelum meninggalkan halaman.");
			}
			setReady(true);
		}
		initialize();
		return () => {
			active = false;
			controller.current?.abort();
		};
	}, [load]);
	useEffect(() => {
		if (!ready) return;
		try {
			sessionStorage.setItem(storageKey, JSON.stringify(drafts));
		} catch {
			setStorageWarning("Draf belum tersimpan di browser. Unduh draf sebelum meninggalkan halaman.");
		}
	}, [drafts, ready]);
	useEffect(() => {
		if (!dirty) return;
		const warn = (event) => {
			event.preventDefault();
			event.returnValue = "";
		};
		window.addEventListener("beforeunload", warn);
		return () => window.removeEventListener("beforeunload", warn);
	}, [dirty]);
	const current = drafts[selected] ?? records.find((item) => item.id === selected);
	const change = (edit) => {
		if (!current) return;
		const next = structuredClone(current);
		edit(next);
		setDrafts((previous) => ({
			...previous,
			[selected]: next
		}));
		setMessage("");
	};
	const tableChange = (index, edit) => change((record) => edit(record.content.tables[index]));
	async function save() {
		if (!current) return;
		setSaving(true);
		setError("");
		setMessage("");
		const request = new AbortController();
		const timeout = window.setTimeout(() => request.abort(), 3e4);
		try {
			const content = structuredClone(current.content);
			for (const table of content.tables) for (const row of table.rows) for (const cell of row) if (cell !== null && typeof cell === "object") cell.items = cell.items.filter((item) => item.trim());
			const { id, ...payload } = {
				...current,
				content: validateProfileContent(content)
			};
			const res = await cmsFetch(`/api/admin/profile-tables/${encodeURIComponent(id)}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
				signal: request.signal
			});
			const result = await res.json();
			if (!res.ok) throw new Error(res.status === 401 ? "Sesi berakhir. Login kembali di tab baru lalu coba simpan. Draf tetap ada." : res.status === 403 ? "Akun ini tidak diizinkan menyimpan. Draf tetap ada." : result.error || "Penyimpanan gagal. Draf tetap ada.");
			setRecords((items) => items.map((item) => item.id === id ? result : item));
			setDrafts((items) => {
				const copy = { ...items };
				delete copy[id];
				return copy;
			});
			setMessage(result.published ? "Tersimpan. Tabel diterbitkan di halaman Profil." : "Tersimpan sebagai draft. Tabel tidak ditampilkan di halaman Profil.");
		} catch (err) {
			setError(request.signal.aborted ? "Waktu tunggu habis. Periksa versi terbaru sebelum mengulang; draf tetap ada." : err instanceof Error ? err.message : "Jaringan bermasalah. Draf tetap ada; silakan coba lagi.");
		} finally {
			window.clearTimeout(timeout);
			setSaving(false);
		}
	}
	function downloadDraft() {
		if (!current) return;
		const url = URL.createObjectURL(new Blob([JSON.stringify(current, null, 2)], { type: "application/json" }));
		const a = document.createElement("a");
		a.href = url;
		a.download = `draf-profil-${current.id}.json`;
		a.click();
		window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
	}
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-[24px]",
		children: [
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
				className: "text-xl font-semibold",
				children: "Isi tabel profil"
			}), /* @__PURE__ */ jsx("p", {
				className: "mt-[8px] text-sm leading-relaxed text-zinc-600",
				children: "Ubah teks, daftar, urutan baris, kolom tahun, dan target di sini. Klaster I–IV berada dalam dokumen “Klaster riset, fokus penelitian, dan program studi”. Dokumen sumber dikelola pada tab Dokumen rujukan."
			})] }),
			error && /* @__PURE__ */ jsxs("div", {
				role: "alert",
				className: "border-l-2 border-red-700 pl-[12px] text-sm text-red-800",
				children: [
					error,
					" ",
					/* @__PURE__ */ jsx("a", {
						href: "/admin/login",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "underline",
						children: "Buka login (tab baru)"
					})
				]
			}),
			message && /* @__PURE__ */ jsx("p", {
				role: "status",
				className: "text-sm text-green-800",
				children: message
			}),
			storageWarning && /* @__PURE__ */ jsx("p", {
				role: "status",
				className: "text-sm text-amber-800",
				children: storageWarning
			}),
			loading ? /* @__PURE__ */ jsx("p", {
				role: "status",
				children: "Memuat tabel…"
			}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [records.length === 0 && /* @__PURE__ */ jsx("p", {
				className: "text-sm",
				children: "Belum ada tabel profil yang aktif. Periksa Sampah atau jalankan inisialisasi tabel sesuai panduan pemasangan."
			}), /* @__PURE__ */ jsxs("fieldset", {
				disabled: saving,
				className: "min-w-0 space-y-[24px] disabled:opacity-70",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "block text-sm font-medium",
					children: ["Pilih dokumen", /* @__PURE__ */ jsx("select", {
						className: `${inputClass} mt-[6px]`,
						value: selected,
						onChange: (e) => {
							setSelected(e.target.value);
							setError("");
							setMessage("");
						},
						children: records.map((item) => /* @__PURE__ */ jsxs("option", {
							value: item.id,
							children: [item.name, drafts[item.id] ? " — belum disimpan" : item.published ? "" : " — draft"]
						}, item.id))
					})]
				}), current && /* @__PURE__ */ jsxs(Fragment$1, { children: [
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-[16px] md:grid-cols-2",
						children: [
							/* @__PURE__ */ jsx(Field, {
								label: "Judul dokumen",
								value: current.name,
								onChange: (value) => change((r) => {
									r.name = value;
								})
							}),
							/* @__PURE__ */ jsx(Field, {
								label: "Kelompok tampilan",
								value: current.groupTitle,
								onChange: (value) => change((r) => {
									r.groupTitle = value;
								})
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "block text-sm font-medium",
								children: ["Urutan dokumen dalam kelompok", /* @__PURE__ */ jsx("input", {
									type: "number",
									min: 0,
									step: 1,
									className: `${inputClass} mt-[6px]`,
									value: current.order,
									onChange: (e) => change((r) => {
										r.order = e.target.valueAsNumber;
									})
								})]
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "flex items-center gap-[8px] text-sm",
								children: [/* @__PURE__ */ jsx("input", {
									type: "checkbox",
									checked: current.published,
									onChange: (e) => change((r) => {
										r.published = e.target.checked;
									})
								}), "Tampilkan dokumen di halaman publik"]
							})
						]
					}),
					current.content.tables.map((table, ti) => /* @__PURE__ */ jsxs("details", {
						open: current.content.tables.length === 1 || void 0,
						className: "border-y border-zinc-300 py-[16px]",
						children: [/* @__PURE__ */ jsx("summary", {
							className: "cursor-pointer font-semibold",
							children: table.title || table.caption || `Tabel ${ti + 1}`
						}), /* @__PURE__ */ jsxs("div", {
							className: "mt-[20px] space-y-[20px]",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "grid gap-[16px] md:grid-cols-2",
									children: [
										/* @__PURE__ */ jsx(Field, {
											label: "Subjudul di atas tabel (opsional)",
											value: table.title,
											onChange: (value) => tableChange(ti, (t) => {
												t.title = value;
											})
										}),
										/* @__PURE__ */ jsx(Field, {
											label: "Nama tabel untuk pembaca layar",
											value: table.caption,
											onChange: (value) => tableChange(ti, (t) => {
												t.caption = value;
											})
										}),
										/* @__PURE__ */ jsx(Field, {
											label: "Pengantar tabel (opsional)",
											value: table.intro,
											multiline: true,
											onChange: (value) => tableChange(ti, (t) => {
												t.intro = value;
											})
										}),
										/* @__PURE__ */ jsx(Field, {
											label: "Catatan bawah tabel (opsional)",
											value: table.note,
											multiline: true,
											onChange: (value) => tableChange(ti, (t) => {
												t.note = value;
											})
										})
									]
								}),
								table.numeric && /* @__PURE__ */ jsx("p", {
									className: "text-sm text-zinc-600",
									children: "Target harus bilangan bulat nol atau lebih. Kosongkan angka untuk tanda “–”. Tahun harus berurutan naik; sesuaikan juga judul dan pengantar jika periode berubah."
								}),
								/* @__PURE__ */ jsx("div", {
									className: "grid gap-[12px] sm:grid-cols-2 lg:grid-cols-3",
									children: table.headers.map((header, ci) => /* @__PURE__ */ jsxs("div", {
										className: "space-y-[8px]",
										children: [/* @__PURE__ */ jsx(Field, {
											label: table.numeric && ci > 0 ? `Tahun kolom ${ci + 1}` : `Judul kolom ${ci + 1}`,
											value: header,
											onChange: (value) => tableChange(ti, (t) => {
												t.headers[ci] = value;
											})
										}), /* @__PURE__ */ jsx("button", {
											type: "button",
											className: buttonClass,
											disabled: table.headers.length <= 2 || table.numeric && ci === 0,
											onClick: () => {
												if (window.confirm(`Hapus kolom “${header}” beserta seluruh isinya dari draf?`)) tableChange(ti, (t) => {
													t.headers.splice(ci, 1);
													t.rows.forEach((row) => row.splice(ci, 1));
												});
											},
											children: "Hapus kolom"
										})]
									}, ci))
								}),
								/* @__PURE__ */ jsxs("button", {
									type: "button",
									className: buttonClass,
									disabled: table.headers.length >= 12,
									onClick: () => tableChange(ti, (t) => {
										t.headers.push(t.numeric ? String(Number(t.headers.at(-1)) + 1) : "Kolom baru");
										t.rows.forEach((row) => row.push(t.numeric ? null : blankCell()));
									}),
									children: ["Tambah ", table.numeric ? "tahun" : "kolom"]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "space-y-[24px]",
									children: table.rows.map((row, ri) => /* @__PURE__ */ jsxs("fieldset", {
										className: "min-w-0 border-t border-zinc-200 pt-[16px]",
										children: [
											/* @__PURE__ */ jsxs("legend", {
												className: "pr-[12px] text-sm font-semibold",
												children: ["Baris ", ri + 1]
											}),
											/* @__PURE__ */ jsx("div", {
												className: `grid gap-[16px] ${table.numeric ? "sm:grid-cols-3" : "md:grid-cols-2"}`,
												children: row.map((cell, ci) => /* @__PURE__ */ jsx("div", {
													className: "min-w-0",
													children: table.numeric && ci > 0 ? /* @__PURE__ */ jsxs("label", {
														className: "block text-sm font-medium",
														children: [table.headers[ci], /* @__PURE__ */ jsx("input", {
															type: "number",
															min: 0,
															step: 1,
															className: `${inputClass} mt-[6px]`,
															value: typeof cell === "number" && Number.isFinite(cell) ? cell : "",
															onChange: (e) => tableChange(ti, (t) => {
																t.rows[ri][ci] = e.target.value === "" ? null : e.target.valueAsNumber;
															})
														})]
													}) : cell !== null && typeof cell === "object" && /* @__PURE__ */ jsxs("div", {
														className: "space-y-[12px]",
														children: [
															/* @__PURE__ */ jsx(Field, {
																label: table.headers[ci],
																value: cell.text,
																multiline: true,
																onChange: (value) => tableChange(ti, (t) => {
																	t.rows[ri][ci].text = value;
																})
															}),
															/* @__PURE__ */ jsx(Field, {
																label: "Daftar tambahan (satu butir per baris)",
																value: cell.items.join("\n"),
																multiline: true,
																onChange: (value) => tableChange(ti, (t) => {
																	t.rows[ri][ci].items = value.split(/\r?\n/);
																})
															}),
															/* @__PURE__ */ jsxs("label", {
																className: "flex gap-[8px] text-sm",
																children: [/* @__PURE__ */ jsx("input", {
																	type: "checkbox",
																	checked: cell.ordered,
																	onChange: (e) => tableChange(ti, (t) => {
																		t.rows[ri][ci].ordered = e.target.checked;
																	})
																}), "Gunakan nomor pada daftar"]
															})
														]
													})
												}, ci))
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "mt-[12px] flex flex-wrap gap-[8px]",
												children: [
													/* @__PURE__ */ jsxs("button", {
														type: "button",
														className: buttonClass,
														disabled: ri === 0,
														onClick: () => tableChange(ti, (t) => {
															t.rows = shift(t.rows, ri, -1);
														}),
														children: ["Naikkan baris ", ri + 1]
													}),
													/* @__PURE__ */ jsxs("button", {
														type: "button",
														className: buttonClass,
														disabled: ri === table.rows.length - 1,
														onClick: () => tableChange(ti, (t) => {
															t.rows = shift(t.rows, ri, 1);
														}),
														children: ["Turunkan baris ", ri + 1]
													}),
													/* @__PURE__ */ jsxs("button", {
														type: "button",
														className: buttonClass,
														onClick: () => {
															if (window.confirm(`Hapus baris ${ri + 1} dari draf?`)) tableChange(ti, (t) => {
																t.rows.splice(ri, 1);
															});
														},
														children: ["Hapus baris ", ri + 1]
													})
												]
											})
										]
									}, `${selected}-${ti}-${ri}`))
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap gap-[8px]",
									children: [
										/* @__PURE__ */ jsx("button", {
											type: "button",
											className: buttonClass,
											disabled: table.rows.length >= 80,
											onClick: () => tableChange(ti, (t) => {
												t.rows.push(t.headers.map((_, ci) => t.numeric && ci > 0 ? null : blankCell()));
											}),
											children: "Tambah baris"
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											className: buttonClass,
											disabled: ti === 0,
											onClick: () => change((r) => {
												r.content.tables = shift(r.content.tables, ti, -1);
											}),
											children: "Naikkan tabel"
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											className: buttonClass,
											disabled: ti === current.content.tables.length - 1,
											onClick: () => change((r) => {
												r.content.tables = shift(r.content.tables, ti, 1);
											}),
											children: "Turunkan tabel"
										}),
										/* @__PURE__ */ jsx("button", {
											type: "button",
											className: buttonClass,
											onClick: () => {
												if (window.confirm("Hapus tabel ini dari draf? Perubahan berlaku setelah disimpan.")) change((r) => {
													r.content.tables.splice(ti, 1);
												});
											},
											children: "Hapus tabel"
										})
									]
								})
							]
						})]
					}, `${selected}-${ti}`)),
					current.content.tables.length === 0 && /* @__PURE__ */ jsx("p", {
						className: "text-sm text-zinc-600",
						children: "Dokumen tanpa tabel tidak tampil di halaman publik, meskipun statusnya terbit."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap gap-[8px]",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							className: buttonClass,
							disabled: current.content.tables.length >= 12,
							onClick: () => change((r) => {
								r.content.tables.push(blankTable());
							}),
							children: "Tambah tabel teks"
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							className: buttonClass,
							disabled: current.content.tables.length >= 12,
							onClick: () => change((r) => {
								r.content.tables.push({
									...blankTable(),
									caption: "Target luaran",
									numeric: true,
									headers: ["Indikator", String((/* @__PURE__ */ new Date()).getFullYear())],
									rows: [[blankCell(), null]]
								});
							}),
							children: "Tambah tabel target"
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "sticky bottom-0 z-10 flex flex-wrap items-center gap-[12px] border-t border-zinc-300 bg-white py-[16px]",
						children: [
							/* @__PURE__ */ jsx("button", {
								type: "button",
								className: "bg-zinc-900 px-[20px] py-[10px] text-sm text-white disabled:opacity-40",
								disabled: !drafts[selected],
								onClick: () => void save(),
								children: saving ? "Menyimpan…" : "Simpan dokumen ini"
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								className: buttonClass,
								onClick: downloadDraft,
								children: "Unduh draf"
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								className: buttonClass,
								onClick: () => {
									if (!drafts[selected] || window.confirm("Buang draf dokumen ini dan muat versi terbaru? Unduh draf terlebih dahulu jika ingin menyimpan salinannya.")) {
										setDrafts((items) => {
											const copy = { ...items };
											delete copy[selected];
											return copy;
										});
										setMessage("");
										load();
									}
								},
								children: "Muat versi terbaru"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/profil",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "text-sm underline underline-offset-4",
								children: "Lihat halaman publik ↗"
							}),
							drafts[selected] && /* @__PURE__ */ jsx("span", {
								className: "text-sm text-amber-800",
								children: "Ada perubahan belum disimpan."
							})
						]
					})
				] })]
			})] }),
			!loading && records.length === 0 && /* @__PURE__ */ jsx("button", {
				type: "button",
				className: buttonClass,
				onClick: () => void load(),
				children: "Coba muat lagi"
			})
		]
	});
}
//#endregion
//#region resources/js/Pages/Admin/Editors/profil/page.tsx
var TABS = [
	{
		key: "profil-pengantar",
		label: "Pengantar"
	},
	{
		key: "profil-visi",
		label: "Visi"
	},
	{
		key: "profil-misi",
		label: "Misi"
	},
	{
		key: "profil-tujuan",
		label: "Tujuan"
	},
	{
		key: "profil-tupoksi",
		label: "Tupoksi"
	},
	{
		key: "profil-ketua",
		label: "Tugas Ketua"
	},
	{
		key: "profil-sekretaris",
		label: "Tugas Sekretaris"
	},
	{
		key: "klaster",
		label: "Bidang Fokus Riset"
	},
	{
		key: "tables",
		label: "Struktur, Klaster & Tabel"
	},
	{
		key: "media",
		label: "Dokumen rujukan"
	}
];
var ANCHORS = {
	"profil-pengantar": "tentang-p3m",
	"profil-visi": "visi-misi",
	"profil-misi": "visi-misi",
	"profil-tujuan": "tujuan",
	"profil-tupoksi": "tugas-fungsi",
	"profil-ketua": "tugas-ketua",
	"profil-sekretaris": "tugas-sekretaris",
	klaster: "bidang-fokus",
	tables: "struktur-organisasi",
	media: "struktur-organisasi"
};
function ProfilAdminPage() {
	const [tab, setTab] = useState("profil-pengantar");
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "flex flex-wrap items-center justify-between gap-3 mb-2",
			children: [/* @__PURE__ */ jsx("h1", {
				className: "font-display text-2xl font-bold",
				children: "Halaman Profil"
			}), /* @__PURE__ */ jsxs("a", {
				href: `/profil#${ANCHORS[tab]}`,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "text-sm font-semibold text-[var(--color-cosmic-candy)] underline underline-offset-4",
				children: ["Lihat bagian publik", /* @__PURE__ */ jsx("span", {
					className: "sr-only",
					children: " (tab baru)"
				})]
			})]
		}),
		/* @__PURE__ */ jsx("p", {
			className: "text-sm text-[var(--color-graphite)] mb-6",
			children: "Konten terbit pada tab ini ditampilkan di /profil, termasuk bidang fokus riset."
		}),
		tab === "media" && /* @__PURE__ */ jsxs("div", {
			className: "mb-6 border-l-2 border-[var(--color-outline-gray)] pl-4 text-sm leading-relaxed text-[var(--color-graphite)]",
			children: [/* @__PURE__ */ jsx("p", {
				className: "font-semibold mb-2",
				children: "Berkas sumber dan dokumen tambahan."
			}), /* @__PURE__ */ jsx("p", { children: "Isi tabel dapat diedit pada tab Struktur, Klaster & Tabel. Mengganti berkas rujukan tidak mengubah isi tabel secara otomatis. Menyembunyikan dokumen atau memindahkannya ke Sampah juga menyembunyikan tabel terkait." })]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap gap-2 mb-6 border-b border-[var(--color-outline-gray)] pb-4",
			children: TABS.map((t) => /* @__PURE__ */ jsx("button", {
				type: "button",
				"aria-pressed": tab === t.key,
				onClick: () => setTab(t.key),
				className: `px-3 py-2 border text-sm focus-visible:outline-2 focus-visible:outline-offset-2 ${tab === t.key ? "border-[var(--color-cosmic-candy)] bg-[var(--color-cosmic-candy)] text-white" : "border-[var(--color-outline-gray)] bg-white hover:bg-[var(--color-whisper-white)]"}`,
				children: t.label
			}, t.key))
		}),
		/* @__PURE__ */ jsx("div", {
			hidden: tab !== "tables",
			children: /* @__PURE__ */ jsx(ProfileTablesEditor, {})
		}),
		tab === "tables" ? null : tab === "media" ? /* @__PURE__ */ jsx(PageMediaEditor, {
			section: "profil-media",
			title: "Dokumen rujukan dan selayang pandang",
			publicHref: "/profil",
			images: true,
			groups: [
				"Struktur Organisasi",
				"Renstra dan Klaster Riset",
				"Peta Jalan Penelitian Institusi",
				"Selayang Pandang P3M"
			]
		}) : tab === "klaster" ? /* @__PURE__ */ jsx(ResourceEditor, {
			hasPublished: true,
			apiPath: "/api/admin/clusters",
			title: "Bidang Fokus Riset",
			publicHref: "/profil",
			fields: [{
				key: "title",
				label: "Bidang fokus",
				required: true
			}, {
				key: "desc",
				label: "Keterangan",
				type: "textarea",
				required: true
			}]
		}, tab) : /* @__PURE__ */ jsx(ResourceEditor, {
			hasPublished: true,
			apiPath: "/api/admin/content-list",
			listPath: `/api/admin/content-list?section=${tab}`,
			extraFields: { section: tab },
			title: TABS.find((t) => t.key === tab).label,
			publicHref: "/profil",
			fields: [{
				key: "text",
				label: "Isi teks",
				type: "textarea",
				required: true
			}]
		}, tab)
	] });
}
//#endregion
export { ProfilAdminPage as default };

//# sourceMappingURL=page-CknYI4J5.js.map