import { t as AdminLayout } from "./AdminLayout-nMtRgeG_.js";
import { Head, Link, router, useForm } from "@inertiajs/react";
import { useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/types.ts
var researchUrl = (category) => "/" + category.replace("-", "/");
//#endregion
//#region resources/js/Pages/Admin/Research.tsx
function Editor({ entry, category, close }) {
	const form = useForm(entry ? {
		category: entry.category,
		year: entry.year,
		title: entry.title,
		leader: entry.leader,
		member1: entry.member1 ?? "",
		member2: entry.member2 ?? "",
		funding: entry.funding,
		order: entry.order,
		published: entry.published
	} : {
		category,
		year: String((/* @__PURE__ */ new Date()).getFullYear()),
		title: "",
		leader: "",
		member1: "",
		member2: "",
		funding: 0,
		order: 0,
		published: false
	});
	function submit(event) {
		event.preventDefault();
		const options = {
			preserveScroll: true,
			onSuccess: close
		};
		if (entry) form.put("/admin/riset-entries/" + entry.id, options);
		else form.post("/admin/riset-entries", options);
	}
	return /* @__PURE__ */ jsxs("section", {
		"aria-label": entry ? "Edit entri" : "Tambah entri",
		className: "bg-white border border-blue-200 rounded-xl p-6 mb-6",
		children: [
			/* @__PURE__ */ jsx("h2", {
				className: "text-xl font-bold mb-5",
				children: entry ? "Edit entri" : "Tambah entri"
			}),
			Object.keys(form.errors).length > 0 && /* @__PURE__ */ jsx("p", {
				role: "alert",
				className: "cms-error mb-4",
				children: "Periksa isian di bawah. Perubahan Anda belum disimpan."
			}),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: submit,
				className: "grid md:grid-cols-2 gap-4",
				children: [
					[
						["year", "Tahun"],
						["leader", "Ketua"],
						["member1", "Anggota 1"],
						["member2", "Anggota 2"]
					].map(([key, label]) => /* @__PURE__ */ jsxs("label", { children: [
						label,
						/* @__PURE__ */ jsx("input", {
							className: "cms-input",
							value: form.data[key],
							required: key === "year" || key === "leader",
							onChange: (e) => form.setData(key, e.target.value)
						}),
						form.errors[key] && /* @__PURE__ */ jsx("span", {
							className: "cms-error",
							children: form.errors[key]
						})
					] }, key)),
					/* @__PURE__ */ jsxs("label", {
						className: "md:col-span-2",
						children: [
							"Judul",
							/* @__PURE__ */ jsx("textarea", {
								autoFocus: true,
								className: "cms-input min-h-24",
								required: true,
								value: form.data.title,
								onChange: (e) => form.setData("title", e.target.value)
							}),
							form.errors.title && /* @__PURE__ */ jsx("span", {
								className: "cms-error",
								children: form.errors.title
							})
						]
					}),
					[["funding", "Pendanaan (rupiah)"], ["order", "Urutan dalam tahun"]].map(([key, label]) => /* @__PURE__ */ jsxs("label", { children: [
						label,
						/* @__PURE__ */ jsx("input", {
							className: "cms-input",
							type: "number",
							min: 0,
							max: 2147483647,
							step: 1,
							required: true,
							value: form.data[key],
							onChange: (e) => form.setData(key, Number(e.target.value))
						}),
						form.errors[key] && /* @__PURE__ */ jsx("span", {
							className: "cms-error",
							children: form.errors[key]
						})
					] }, key)),
					/* @__PURE__ */ jsxs("label", {
						className: "md:col-span-2 flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("input", {
							type: "checkbox",
							checked: form.data.published,
							onChange: (e) => form.setData("published", e.target.checked)
						}), "Publikasikan di situs"]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "md:col-span-2 flex gap-3",
						children: [/* @__PURE__ */ jsx("button", {
							className: "cms-button",
							disabled: form.processing,
							children: form.processing ? "Menyimpan…" : "Simpan"
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: close,
							disabled: form.processing,
							className: "cms-button-secondary",
							children: "Batal"
						})]
					})
				]
			})
		]
	});
}
function Research({ entries, categories, filters }) {
	const [query, setQuery] = useState(filters.q);
	const [editing, setEditing] = useState(void 0);
	const [deleting, setDeleting] = useState(null);
	const [busy, setBusy] = useState(false);
	function browse(extra = {}) {
		router.get("/admin/riset-entries", {
			...filters,
			...extra,
			trash: extra.trash ?? filters.trash ? 1 : 0
		}, { preserveState: false });
	}
	return /* @__PURE__ */ jsxs(AdminLayout, {
		title: "Penelitian & PkM",
		children: [
			/* @__PURE__ */ jsx(Head, { title: "Kelola Penelitian & PkM" }),
			/* @__PURE__ */ jsx("p", {
				className: "text-slate-500 mb-6",
				children: "Perubahan data terpublikasi akan memperbarui tabel, grafik, dan rekap pada situs."
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flex flex-wrap gap-2 mb-5",
				children: Object.entries(categories).map(([key, label]) => /* @__PURE__ */ jsx("button", {
					disabled: editing !== void 0,
					onClick: () => browse({ category: key }),
					className: filters.category === key ? "cms-button" : "cms-button-secondary",
					children: label
				}, key))
			}),
			editing !== void 0 && /* @__PURE__ */ jsx(Editor, {
				entry: editing,
				category: filters.category,
				close: () => setEditing(void 0)
			}, editing?.id ?? "new"),
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-3 items-center mb-5",
				children: [
					/* @__PURE__ */ jsxs("form", {
						onSubmit: (e) => {
							e.preventDefault();
							browse({ q: query });
						},
						className: "flex gap-2 flex-1",
						children: [/* @__PURE__ */ jsx("input", {
							"aria-label": "Cari judul atau ketua",
							placeholder: "Cari judul atau ketua…",
							className: "cms-input !mt-0 max-w-sm",
							value: query,
							onChange: (e) => setQuery(e.target.value)
						}), /* @__PURE__ */ jsx("button", {
							disabled: editing !== void 0,
							className: "cms-button-secondary",
							children: "Cari"
						})]
					}),
					/* @__PURE__ */ jsx("button", {
						disabled: editing !== void 0,
						onClick: () => browse({ trash: !filters.trash }),
						className: "cms-button-secondary",
						children: filters.trash ? "Kembali ke data aktif" : "Buka sampah"
					}),
					!filters.trash && /* @__PURE__ */ jsx("button", {
						disabled: editing !== void 0,
						onClick: () => setEditing(null),
						className: "cms-button",
						children: "+ Tambah entri"
					}),
					/* @__PURE__ */ jsx(Link, {
						href: researchUrl(filters.category),
						className: "text-sm text-blue-700",
						children: "Lihat di situs ↗"
					})
				]
			}),
			deleting && /* @__PURE__ */ jsxs("div", {
				role: "alertdialog",
				"aria-label": "Konfirmasi pindah ke sampah",
				className: "p-5 bg-amber-50 border border-amber-200 mb-5 rounded-xl",
				children: [/* @__PURE__ */ jsxs("p", { children: [
					"Pindahkan ",
					/* @__PURE__ */ jsx("strong", { children: deleting.title || "(Judul belum diisi)" }),
					" ke sampah? Entri akan hilang dari situs dan dapat dipulihkan."
				] }), /* @__PURE__ */ jsxs("div", {
					className: "flex gap-3 mt-3",
					children: [/* @__PURE__ */ jsx("button", {
						disabled: busy,
						className: "cms-button",
						onClick: () => {
							setBusy(true);
							router.delete("/admin/riset-entries/" + deleting.id, {
								preserveScroll: true,
								onSuccess: () => setDeleting(null),
								onFinish: () => setBusy(false)
							});
						},
						children: "Pindahkan"
					}), /* @__PURE__ */ jsx("button", {
						disabled: busy,
						onClick: () => setDeleting(null),
						className: "cms-button-secondary",
						children: "Batal"
					})]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "overflow-auto rounded-xl border border-slate-200 bg-white",
				children: /* @__PURE__ */ jsxs("table", {
					className: "w-full text-sm text-left",
					children: [/* @__PURE__ */ jsx("thead", {
						className: "bg-slate-100",
						children: /* @__PURE__ */ jsx("tr", { children: [
							"Tahun",
							"Judul & tim",
							"Pendanaan",
							"Status",
							"Aksi"
						].map((label) => /* @__PURE__ */ jsx("th", {
							className: "p-4",
							children: label
						}, label)) })
					}), /* @__PURE__ */ jsxs("tbody", { children: [entries.data.map((entry) => /* @__PURE__ */ jsxs("tr", {
						className: "border-t border-slate-100",
						children: [
							/* @__PURE__ */ jsx("td", {
								className: "p-4 align-top",
								children: entry.year
							}),
							/* @__PURE__ */ jsxs("td", {
								className: "p-4 min-w-64 max-w-xl",
								children: [/* @__PURE__ */ jsx("p", {
									className: "font-semibold",
									children: entry.title || "(Judul belum diisi)"
								}), /* @__PURE__ */ jsx("p", {
									className: "text-slate-500 mt-1",
									children: [
										entry.leader,
										entry.member1,
										entry.member2
									].filter(Boolean).join(" · ")
								})]
							}),
							/* @__PURE__ */ jsxs("td", {
								className: "p-4 whitespace-nowrap",
								children: ["Rp ", new Intl.NumberFormat("id-ID").format(entry.funding)]
							}),
							/* @__PURE__ */ jsx("td", {
								className: "p-4",
								children: filters.trash ? "Sampah" : entry.published ? "Terbit" : "Draft"
							}),
							/* @__PURE__ */ jsx("td", {
								className: "p-4",
								children: /* @__PURE__ */ jsx("div", {
									className: "flex gap-3",
									children: filters.trash ? /* @__PURE__ */ jsx("button", {
										className: "text-blue-700",
										disabled: busy,
										onClick: () => {
											setBusy(true);
											router.post("/admin/riset-entries/" + entry.id + "/restore", {}, {
												preserveScroll: true,
												onFinish: () => setBusy(false)
											});
										},
										children: "Pulihkan"
									}) : /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("button", {
										className: "text-blue-700",
										disabled: editing !== void 0,
										onClick: () => setEditing(entry),
										children: "Edit"
									}), /* @__PURE__ */ jsx("button", {
										className: "text-red-700",
										disabled: editing !== void 0,
										onClick: () => setDeleting(entry),
										children: "Sampah"
									})] })
								})
							})
						]
					}, entry.id)), !entries.data.length && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
						colSpan: 5,
						className: "p-10 text-center text-slate-500",
						children: "Tidak ada entri yang sesuai."
					}) })] })]
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-4 items-center justify-between mt-5 text-sm",
				children: [/* @__PURE__ */ jsxs("p", { children: [
					entries.total,
					" entri · Halaman ",
					entries.current_page,
					" dari ",
					entries.last_page
				] }), /* @__PURE__ */ jsxs("div", {
					className: "flex gap-3",
					children: [entries.prev_page_url && /* @__PURE__ */ jsx(Link, {
						className: "cms-button-secondary",
						href: entries.prev_page_url,
						children: "← Sebelumnya"
					}), entries.next_page_url && /* @__PURE__ */ jsx(Link, {
						className: "cms-button-secondary",
						href: entries.next_page_url,
						children: "Berikutnya →"
					})]
				})]
			})
		]
	});
}
//#endregion
export { Research as default };

//# sourceMappingURL=Research-DP9sAtGX.js.map