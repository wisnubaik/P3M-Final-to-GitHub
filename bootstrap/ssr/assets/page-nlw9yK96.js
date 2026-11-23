import { n as useRouter } from "./navigation-95f8aNj8.js";
import { n as useToast, r as cmsFetch } from "./Toast-CstCxzCF.js";
import { i as superadminNextSteps, r as isActivatedSuperadmin, t as ROLE_LABEL } from "./admin-access-CbLO31hR.js";
import { t as ConfirmDialog } from "./ConfirmDialog-BrdWjo9Z.js";
import { t as ActionDialog } from "./ActionDialog-CNXrKzgk.js";
import { useCallback, useEffect, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/kelola-akun/page.tsx
var input = "w-full border border-[var(--color-outline-gray)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)]";
var primary = "bg-[var(--color-absolute-zero)] text-white text-sm font-semibold px-4 py-2 hover:bg-black transition-colors disabled:opacity-50";
var link = "text-[13px] font-medium hover:underline disabled:opacity-40";
var LAST_SUPERADMIN_INTRO = "Satu-satunya superadmin yang bisa dipakai masuk (aktif dan sudah ganti password), jadi tidak bisa dinonaktifkan atau dihapus. Langkah selanjutnya:";
function formatDate(value) {
	if (!value) return "belum pernah";
	return new Intl.DateTimeFormat("id-ID", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(new Date(value));
}
async function call(url, method, body) {
	try {
		const res = await cmsFetch(url, {
			method,
			headers: body ? { "Content-Type": "application/json" } : void 0,
			body: body ? JSON.stringify(body) : void 0
		});
		const data = await res.json().catch(() => ({}));
		return {
			ok: res.ok,
			data
		};
	} catch {
		return {
			ok: false,
			data: { error: "Jaringan gagal. Isian belum disimpan, coba lagi." }
		};
	}
}
function KelolaAkunPage() {
	const { showToast } = useToast();
	const router = useRouter();
	const [accounts, setAccounts] = useState(null);
	const [form, setForm] = useState(null);
	const [pending, setPending] = useState(null);
	const [busy, setBusy] = useState(false);
	const [dialogError, setDialogError] = useState(null);
	const [tempPassword, setTempPassword] = useState(null);
	const load = useCallback(async () => {
		const { ok, data } = await call("/api/admin/accounts", "GET");
		if (ok) setAccounts(data);
		else showToast(data.error ?? "Gagal memuat akun.", "error");
	}, [showToast]);
	useEffect(() => {
		load();
	}, [load]);
	function openPending(p) {
		setDialogError(null);
		setPending(p);
	}
	async function run(url, method, body, success, opts) {
		setBusy(true);
		setDialogError(null);
		const { ok, data } = await call(url, method, body);
		setBusy(false);
		if (!ok) {
			setDialogError(data.error ?? "Gagal.");
			if (pending?.kind === "activate") {
				showToast(data.error ?? "Gagal.", "error");
				setPending(null);
			}
			if (data.code === "LAST_SUPERADMIN") await load();
			return null;
		}
		setPending(null);
		if (opts?.leaving) {
			router.push("/admin/login");
			router.refresh();
			return data;
		}
		showToast(success);
		await load();
		return data;
	}
	async function submitForm(e) {
		e.preventDefault();
		if (!form) return;
		const value = {
			...form.value,
			email: form.value.email.trim().toLowerCase(),
			name: form.value.name.trim()
		};
		if (form.mode === "create") {
			if (value.role === "SUPERADMIN") return openPending({
				kind: "createSuperadmin",
				form: value
			});
			setBusy(true);
			const { ok, data } = await call("/api/admin/accounts", "POST", value);
			setBusy(false);
			if (!ok) return showToast(data.error ?? "Gagal membuat akun.", "error");
			setForm(null);
			setTempPassword({
				email: value.email,
				password: data.temporaryPassword,
				reason: "Akun baru dibuat.",
				validHours: data.temporaryPasswordValidHours
			});
			return load();
		}
		const account = form.account;
		const changesOtherSuperadminEmail = !account.isSelf && account.role === "SUPERADMIN" && value.email !== account.email;
		if (account.isSelf || changesOtherSuperadminEmail) return openPending({
			kind: "profileConfirm",
			account,
			form: value
		});
		setBusy(true);
		const { ok, data } = await call(`/api/admin/accounts/${account.id}`, "PATCH", {
			action: "updateProfile",
			...value
		});
		setBusy(false);
		if (!ok) return showToast(data.error ?? "Gagal menyimpan.", "error");
		setForm(null);
		showToast("Data akun diperbarui.");
		load();
	}
	async function confirmPending(confirm) {
		if (!pending) return;
		switch (pending.kind) {
			case "createSuperadmin": {
				const data = await run("/api/admin/accounts", "POST", {
					...pending.form,
					...confirm
				}, "Akun superadmin dibuat.");
				if (data) {
					setForm(null);
					setTempPassword({
						email: pending.form.email,
						password: data.temporaryPassword,
						reason: "Akun superadmin baru dibuat.",
						validHours: data.temporaryPasswordValidHours
					});
				}
				return;
			}
			case "profileConfirm": {
				const self = pending.account.isSelf;
				if (await run(`/api/admin/accounts/${pending.account.id}`, "PATCH", {
					action: "updateProfile",
					...pending.form,
					...confirm
				}, self ? "Data akun Anda diperbarui." : "Data akun diperbarui.")) {
					setForm(null);
					if (self) window.location.reload();
				}
				return;
			}
			case "role":
				await run(`/api/admin/accounts/${pending.account.id}`, "PATCH", {
					action: "setRole",
					role: pending.role,
					...confirm
				}, `Role ${pending.account.email} diubah.`);
				return;
			case "deactivate":
				await run(`/api/admin/accounts/${pending.account.id}`, "PATCH", {
					action: "deactivate",
					...confirm
				}, `${pending.account.email} dinonaktifkan.`, { leaving: pending.account.isSelf });
				return;
			case "delete":
				await run(`/api/admin/accounts/${pending.account.id}`, "DELETE", confirm, `${pending.account.email} dihapus.`, { leaving: pending.account.isSelf });
				return;
			case "resetPassword": {
				const data = await run(`/api/admin/accounts/${pending.account.id}`, "PATCH", {
					action: "resetPassword",
					...confirm
				}, "Password direset.");
				if (data) setTempPassword({
					email: pending.account.email,
					password: data.temporaryPassword,
					reason: "Password direset.",
					validHours: data.temporaryPasswordValidHours
				});
				return;
			}
		}
	}
	const dialog = pending ? describe(pending) : null;
	const activatedSuperadmins = accounts?.filter(isActivatedSuperadmin).length ?? 0;
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "flex flex-wrap items-start justify-between gap-4 mb-2",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
				className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-1",
				children: "Kelola Akun"
			}), /* @__PURE__ */ jsx("p", {
				className: "text-sm text-[var(--color-graphite)] max-w-[640px]",
				children: "Nonaktifkan untuk menghentikan akses (masih bisa diaktifkan kembali). Hapus bersifat permanen, tetapi riwayatnya di Activity Log tetap tersimpan. Minimal harus selalu ada satu superadmin yang bisa dipakai masuk (aktif dan sudah ganti password); superadmin yang belum login belum dihitung."
			})] }), /* @__PURE__ */ jsx("button", {
				className: primary,
				onClick: () => setForm({
					mode: "create",
					value: {
						name: "",
						email: "",
						role: "ADMIN"
					}
				}),
				children: "+ Tambah akun"
			})]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "text-[13px] text-[var(--color-graphite)] mb-6 border-l-2 border-[var(--color-outline-gray)] pl-3 max-w-[680px]",
			children: [
				/* @__PURE__ */ jsx("b", { children: "Superadmin" }),
				": semua menu, termasuk Pengaturan Situs, Hero, Quick Access, Kartu Hub, Halaman Profil, Kelola Akun, dan hapus permanen. ",
				/* @__PURE__ */ jsx("b", { children: "Admin" }),
				": semua konten lain, Sampah, dan upload berkas."
			]
		}),
		!accounts ? /* @__PURE__ */ jsx("div", {
			className: "text-sm text-[var(--color-graphite)]",
			children: "Memuat..."
		}) : /* @__PURE__ */ jsx("div", {
			className: "overflow-x-auto bg-white border border-[var(--color-outline-gray)]",
			children: /* @__PURE__ */ jsxs("table", {
				className: "w-full min-w-[860px] text-sm",
				children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
					className: "text-left text-[12px] text-[var(--color-graphite)] border-b border-[var(--color-outline-gray)] bg-[var(--color-whisper-white)]",
					children: [
						/* @__PURE__ */ jsx("th", {
							className: "px-4 py-3 font-semibold",
							children: "Nama & email"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-4 py-3 font-semibold",
							children: "Role"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-4 py-3 font-semibold",
							children: "Status"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-4 py-3 font-semibold",
							children: "Login terakhir"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "px-4 py-3 font-semibold text-right",
							children: "Aksi"
						})
					]
				}) }), /* @__PURE__ */ jsx("tbody", { children: accounts.map((a) => /* @__PURE__ */ jsxs("tr", {
					className: `border-b border-[var(--color-outline-gray)] last:border-0 align-top ${a.isActive ? "" : "bg-[var(--color-whisper-white)] text-[var(--color-graphite)]"}`,
					children: [
						/* @__PURE__ */ jsxs("td", {
							className: "px-4 py-3",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "font-medium text-[var(--color-absolute-zero)]",
								children: [
									a.name,
									" ",
									a.isSelf && /* @__PURE__ */ jsx("span", {
										className: "text-[11px] text-[var(--color-graphite)]",
										children: "(Anda)"
									})
								]
							}), /* @__PURE__ */ jsx("div", {
								className: "text-[12px] text-[var(--color-graphite)] break-all",
								children: a.email
							})]
						}),
						/* @__PURE__ */ jsx("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ jsx("span", {
								className: `text-[11px] font-bold uppercase tracking-wider px-1.5 py-0.5 ${a.role === "SUPERADMIN" ? "bg-[var(--color-cosmic-candy)] text-white" : "bg-[var(--color-whisper-white)] border border-[var(--color-outline-gray)]"}`,
								children: ROLE_LABEL[a.role]
							})
						}),
						/* @__PURE__ */ jsxs("td", {
							className: "px-4 py-3 text-[12px] leading-relaxed",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: a.isActive ? "text-[var(--color-teal-600)] font-semibold" : "text-[var(--color-rose-600)] font-semibold",
									children: a.isActive ? "Aktif" : "Nonaktif"
								}),
								a.mustChangePassword && (a.tempPasswordExpiresAt && new Date(a.tempPasswordExpiresAt) < /* @__PURE__ */ new Date() ? /* @__PURE__ */ jsx("div", {
									className: "text-[var(--color-rose-600)]",
									children: "Password sementara kedaluwarsa, reset ulang"
								}) : /* @__PURE__ */ jsxs("div", {
									className: "text-[var(--color-cosmic-candy)]",
									children: ["Menunggu ganti password", a.tempPasswordExpiresAt && ` (berlaku s.d. ${formatDate(a.tempPasswordExpiresAt)})`]
								})),
								a.role === "SUPERADMIN" && a.isActive && !isActivatedSuperadmin(a) && /* @__PURE__ */ jsx("div", { children: "Belum dihitung sebagai superadmin usable sampai ganti password selesai" })
							]
						}),
						/* @__PURE__ */ jsx("td", {
							className: "px-4 py-3 text-[12px] whitespace-nowrap",
							children: formatDate(a.lastLoginAt)
						}),
						/* @__PURE__ */ jsx("td", {
							className: "px-4 py-3",
							children: (() => {
								const isLastSuperadmin = isActivatedSuperadmin(a) && activatedSuperadmins <= 1;
								const lastSuperadminHint = isLastSuperadmin ? `${LAST_SUPERADMIN_INTRO}\n${superadminNextSteps(accounts.filter((o) => o.role === "SUPERADMIN" && o.id !== a.id))}` : void 0;
								return /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap justify-end gap-x-3 gap-y-1",
									children: [
										/* @__PURE__ */ jsx("button", {
											className: `${link} text-[var(--color-absolute-zero)]`,
											onClick: () => setForm({
												mode: "edit",
												account: a,
												value: {
													name: a.name,
													email: a.email,
													role: a.role
												}
											}),
											children: "Ubah data"
										}),
										!a.isSelf && a.isActive && /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("button", {
											className: `${link} text-[var(--color-absolute-zero)]`,
											onClick: () => openPending({
												kind: "role",
												account: a,
												role: a.role === "SUPERADMIN" ? "ADMIN" : "SUPERADMIN"
											}),
											children: ["Jadikan ", a.role === "SUPERADMIN" ? "admin" : "superadmin"]
										}), /* @__PURE__ */ jsx("button", {
											className: `${link} text-[var(--color-absolute-zero)]`,
											onClick: () => openPending({
												kind: "resetPassword",
												account: a
											}),
											children: "Reset password"
										})] }),
										!a.isSelf && !a.isActive && /* @__PURE__ */ jsx("button", {
											className: `${link} text-[var(--color-teal-600)]`,
											onClick: () => openPending({
												kind: "activate",
												account: a
											}),
											children: "Aktifkan kembali"
										}),
										a.isActive && /* @__PURE__ */ jsx("button", {
											className: `${link} text-[var(--color-rose-600)]`,
											disabled: isLastSuperadmin,
											title: lastSuperadminHint,
											onClick: () => openPending({
												kind: "deactivate",
												account: a
											}),
											children: "Nonaktifkan"
										}),
										/* @__PURE__ */ jsx("button", {
											className: `${link} text-[var(--color-rose-600)]`,
											disabled: isLastSuperadmin,
											title: lastSuperadminHint,
											onClick: () => openPending({
												kind: "delete",
												account: a
											}),
											children: "Hapus"
										})
									]
								}), lastSuperadminHint && /* @__PURE__ */ jsx("p", {
									className: "mt-1.5 ml-auto max-w-[380px] text-left whitespace-pre-line text-[12px] leading-snug text-[var(--color-graphite)]",
									children: lastSuperadminHint
								})] });
							})()
						})
					]
				}, a.id)) })]
			})
		}),
		form && /* @__PURE__ */ jsx("div", {
			className: "fixed inset-0 bg-black/40 grid place-items-center z-[100] p-5",
			onClick: () => !busy && setForm(null),
			children: /* @__PURE__ */ jsxs("form", {
				onSubmit: submitForm,
				onClick: (e) => e.stopPropagation(),
				className: "bg-white w-full max-w-[440px] p-6 flex flex-col gap-4",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "font-display font-bold text-lg text-[var(--color-absolute-zero)]",
						children: form.mode === "create" ? "Tambah akun" : "Ubah data akun"
					}),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						htmlFor: "acc-name",
						className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1",
						children: "Nama tampilan"
					}), /* @__PURE__ */ jsx("input", {
						id: "acc-name",
						className: input,
						value: form.value.name,
						maxLength: 80,
						required: true,
						onChange: (e) => setForm({
							...form,
							value: {
								...form.value,
								name: e.target.value
							}
						})
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						htmlFor: "acc-email",
						className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1",
						children: "Email (dipakai untuk login)"
					}), /* @__PURE__ */ jsx("input", {
						id: "acc-email",
						type: "email",
						className: input,
						value: form.value.email,
						required: true,
						spellCheck: false,
						onChange: (e) => setForm({
							...form,
							value: {
								...form.value,
								email: e.target.value
							}
						})
					})] }),
					form.mode === "create" && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						htmlFor: "acc-role",
						className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1",
						children: "Role"
					}), /* @__PURE__ */ jsxs("select", {
						id: "acc-role",
						className: `${input} bg-white`,
						value: form.value.role,
						onChange: (e) => setForm({
							...form,
							value: {
								...form.value,
								role: e.target.value
							}
						}),
						children: [/* @__PURE__ */ jsx("option", {
							value: "ADMIN",
							children: "Admin (kelola konten)"
						}), /* @__PURE__ */ jsx("option", {
							value: "SUPERADMIN",
							children: "Superadmin (akses penuh)"
						})]
					})] }),
					form.mode === "create" ? /* @__PURE__ */ jsx("p", {
						className: "text-[12px] text-[var(--color-graphite)]",
						children: "Sistem membuat password sementara yang ditampilkan sekali. Pemilik akun wajib menggantinya saat login pertama."
					}) : form.account?.isSelf ? /* @__PURE__ */ jsx("p", {
						className: "text-[12px] text-[var(--color-graphite)]",
						children: "Mengubah data akun sendiri memerlukan konfirmasi password."
					}) : form.account?.role === "SUPERADMIN" ? /* @__PURE__ */ jsx("p", {
						className: "text-[12px] text-[var(--color-graphite)]",
						children: "Mengubah email superadmin lain memerlukan konfirmasi email dan password. Mengubah nama saja tidak perlu."
					}) : null,
					/* @__PURE__ */ jsxs("div", {
						className: "flex gap-3 justify-end",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setForm(null),
							className: "text-sm font-medium text-[var(--color-graphite)] px-4 py-2",
							children: "Batal"
						}), /* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: busy,
							className: primary,
							children: busy ? "Memproses..." : form.mode === "create" ? "Buat akun" : "Simpan"
						})]
					})
				]
			})
		}),
		pending?.kind === "activate" ? /* @__PURE__ */ jsx(ConfirmDialog, {
			open: true,
			danger: false,
			title: "Aktifkan kembali akun ini?",
			message: `${pending.account.email} bisa login lagi dengan password terakhirnya.`,
			confirmLabel: "Aktifkan",
			onConfirm: () => run(`/api/admin/accounts/${pending.account.id}`, "PATCH", { action: "activate" }, "Akun diaktifkan kembali."),
			onCancel: () => setPending(null)
		}) : /* @__PURE__ */ jsx(ActionDialog, {
			open: Boolean(dialog),
			tier: dialog?.tier ?? 2,
			title: dialog?.title ?? "",
			consequences: dialog?.consequences ?? [],
			confirmLabel: dialog?.confirmLabel ?? "",
			targetEmail: dialog?.targetEmail,
			busy,
			error: dialogError,
			onConfirm: confirmPending,
			onCancel: () => setPending(null)
		}),
		tempPassword && /* @__PURE__ */ jsx("div", {
			className: "fixed inset-0 bg-black/50 grid place-items-center z-[130] p-5",
			children: /* @__PURE__ */ jsxs("div", {
				className: "bg-white w-full max-w-[460px] p-6",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "font-display font-bold text-lg text-[var(--color-absolute-zero)] mb-1",
						children: "Password sementara"
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "text-sm text-[var(--color-graphite)] mb-4",
						children: [
							tempPassword.reason,
							" Berikan password ini kepada pemilik akun ",
							/* @__PURE__ */ jsx("b", {
								className: "break-all",
								children: tempPassword.email
							}),
							" secara langsung (bukan lewat grup chat). ",
							/* @__PURE__ */ jsx("b", { children: "Password ini hanya ditampilkan sekali" }),
							" dan berlaku ",
							tempPasswordValidText(tempPassword.validHours),
							". Pemilik akun wajib menggantinya saat login."
						]
					}),
					/* @__PURE__ */ jsx("code", {
						className: "block text-center text-lg font-mono bg-[var(--color-whisper-white)] border border-[var(--color-outline-gray)] px-3 py-3 mb-4 select-all",
						children: tempPassword.password
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex gap-3 justify-end",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							className: "text-sm font-medium text-[var(--color-graphite)] border border-[var(--color-outline-gray)] px-4 py-2",
							onClick: () => navigator.clipboard?.writeText(tempPassword.password),
							children: "Salin"
						}), /* @__PURE__ */ jsx("button", {
							type: "button",
							className: primary,
							onClick: () => setTempPassword(null),
							children: "Sudah saya catat"
						})]
					})
				]
			})
		})
	] });
}
function tempPasswordValidText(hours) {
	return hours % 24 === 0 ? `${hours / 24} hari` : `${hours} jam`;
}
function describe(p) {
	switch (p.kind) {
		case "createSuperadmin": return {
			tier: 3,
			title: "Buat akun superadmin?",
			targetEmail: p.form.email,
			confirmLabel: "Buat superadmin",
			consequences: [
				`${p.form.email} akan mendapat akses penuh: Pengaturan Situs, Hero, Profil, Kelola Akun, dan hapus permanen.`,
				"Superadmin bisa menonaktifkan atau menghapus akun lain, termasuk superadmin lain.",
				"Saat login pertama, akun ini wajib mengganti password sementara.",
				"Akun ini baru dihitung sebagai superadmin usable setelah ia mengganti password."
			]
		};
		case "profileConfirm": return {
			tier: 3,
			title: p.account.isSelf ? "Ubah data akun Anda?" : `Ubah email superadmin ${p.account.name}?`,
			targetEmail: p.account.email,
			confirmLabel: "Simpan perubahan",
			consequences: [p.form.email !== p.account.email ? `Email login ${p.account.isSelf ? "Anda" : "akun ini"} berubah menjadi ${p.form.email}. Login berikutnya wajib memakai email baru.` : "Nama tampilan akan diperbarui."]
		};
		case "role": return p.role === "SUPERADMIN" ? {
			tier: 3,
			title: `Jadikan ${p.account.name} superadmin?`,
			targetEmail: p.account.email,
			confirmLabel: "Jadikan superadmin",
			consequences: [
				"Akun ini mendapat akses penuh, termasuk Kelola Akun dan hapus permanen.",
				"Sesi login akun ini langsung berakhir.",
				...p.account.mustChangePassword ? ["Akun ini baru dihitung sebagai superadmin usable setelah ia mengganti password."] : []
			]
		} : {
			tier: 3,
			title: `Turunkan ${p.account.name} menjadi admin?`,
			targetEmail: p.account.email,
			confirmLabel: "Jadikan admin",
			consequences: ["Akun ini kehilangan akses ke Pengaturan Situs, Hero, Profil, Kelola Akun, dan hapus permanen.", "Sesi login akun ini langsung berakhir."]
		};
		case "deactivate": return p.account.role === "SUPERADMIN" ? {
			tier: 3,
			title: p.account.isSelf ? "Nonaktifkan akun Anda sendiri?" : `Nonaktifkan superadmin ${p.account.name}?`,
			targetEmail: p.account.email,
			confirmLabel: "Nonaktifkan",
			consequences: [
				p.account.isSelf ? "Anda langsung keluar dari semua perangkat dan tidak bisa login lagi." : "Akun ini langsung keluar dari semua perangkat dan tidak bisa login.",
				p.account.isSelf ? "Anda kehilangan seluruh akses pengelolaan akun dan pengaturan situs." : "Akun ini kehilangan seluruh akses pengelolaan akun dan pengaturan situs.",
				p.account.isSelf ? "Hanya superadmin lain yang bisa mengaktifkan akun Anda kembali." : "Datanya tetap tersimpan dan bisa diaktifkan kembali."
			]
		} : {
			tier: 2,
			title: `Nonaktifkan ${p.account.name}?`,
			confirmLabel: "Nonaktifkan",
			consequences: ["Akun ini langsung keluar dari semua perangkat dan tidak bisa login sampai diaktifkan kembali.", "Riwayat aktivitasnya di Activity Log tetap tersimpan."]
		};
		case "delete": return {
			tier: 3,
			title: p.account.isSelf ? "Hapus akun Anda sendiri?" : `Hapus akun ${p.account.name}?`,
			targetEmail: p.account.email,
			confirmLabel: "Hapus permanen",
			consequences: [
				"Akun dihapus PERMANEN dan tidak bisa dipulihkan. Kalau hanya ingin menghentikan akses, pakai Nonaktifkan.",
				p.account.isSelf ? "Anda langsung keluar dari semua perangkat dan tidak bisa login lagi." : "Akun ini langsung keluar dari semua perangkat.",
				"Riwayat aktivitasnya di Activity Log tetap tersimpan (memakai email akun).",
				...p.account.role === "SUPERADMIN" ? ["Akun ini kehilangan seluruh akses pengelolaan akun dan pengaturan situs."] : []
			]
		};
		case "resetPassword": return {
			tier: p.account.role === "SUPERADMIN" ? 3 : 2,
			targetEmail: p.account.email,
			title: `Reset password ${p.account.name}?`,
			confirmLabel: "Reset password",
			consequences: [
				"Password lama langsung tidak berlaku dan akun ini keluar dari semua perangkat.",
				`Sistem membuat password sementara (berlaku ${tempPasswordValidText(72)}) yang harus Anda sampaikan kepada pemilik akun.`,
				"Pemilik akun wajib mengganti password saat login berikutnya."
			]
		};
		default: return null;
	}
}
//#endregion
export { KelolaAkunPage as default };

//# sourceMappingURL=page-nlw9yK96.js.map