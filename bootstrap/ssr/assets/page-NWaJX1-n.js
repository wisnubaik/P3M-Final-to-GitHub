import { n as useRouter } from "./navigation-95f8aNj8.js";
import { n as useToast, r as cmsFetch } from "./Toast-CstCxzCF.js";
import { t as ROLE_LABEL } from "./admin-access-CbLO31hR.js";
import { t as ActionDialog } from "./ActionDialog-CNXrKzgk.js";
import { useCallback, useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/akun/page.tsx
var input = "w-full border border-[var(--color-outline-gray)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)]";
var primary = "bg-[var(--color-absolute-zero)] text-white text-sm font-semibold px-4 py-2 hover:bg-black transition-colors disabled:opacity-50";
var secondary = "text-sm font-medium text-[var(--color-graphite)] border border-[var(--color-outline-gray)] px-4 py-2 hover:border-[var(--color-absolute-zero)] transition-colors disabled:opacity-50";
function formatDate(value) {
	if (!value) return "belum pernah";
	return new Intl.DateTimeFormat("id-ID", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(new Date(value));
}
async function send(url, method, body) {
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
function AccountPage() {
	const router = useRouter();
	const [me, setMe] = useState(null);
	const load = useCallback(async () => {
		const { ok, data } = await send("/api/admin/account", "GET");
		if (ok) setMe(data);
	}, []);
	useEffect(() => {
		load();
	}, [load]);
	if (!me) return /* @__PURE__ */ jsx("div", {
		className: "text-sm text-[var(--color-graphite)]",
		children: "Memuat..."
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "max-w-[600px]",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-1",
				children: "Akun Saya"
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "text-sm text-[var(--color-graphite)] mb-6",
				children: [
					me.name,
					" · ",
					me.email,
					" · ",
					/* @__PURE__ */ jsx("b", { children: ROLE_LABEL[me.role] }),
					/* @__PURE__ */ jsx("br", {}),
					"Login terakhir: ",
					formatDate(me.lastLoginAt)
				]
			}),
			me.setup && /* @__PURE__ */ jsxs("div", {
				role: "status",
				className: "mb-8 border-l-4 border-[var(--color-cosmic-candy)] bg-white p-4 text-sm text-[var(--color-absolute-zero)]",
				children: [
					/* @__PURE__ */ jsx("b", { children: "Satu langkah lagi sebelum bisa memakai panel." }),
					/* @__PURE__ */ jsx("br", {}),
					"Akun ini memakai password sementara. Ganti dengan password milik Anda sendiri di bawah."
				]
			}),
			/* @__PURE__ */ jsx(ChangePassword, {
				me,
				onDone: () => {
					router.replace("/admin/login?reason=password-changed");
					router.refresh();
				}
			}),
			!me.setup && /* @__PURE__ */ jsx(LogoutEverywhere, {})
		]
	});
}
function ChangePassword({ me, onDone }) {
	const { showToast } = useToast();
	const [current, setCurrent] = useState("");
	const [next, setNext] = useState("");
	const [repeat, setRepeat] = useState("");
	const [busy, setBusy] = useState(false);
	const [done, setDone] = useState(false);
	async function submit(e) {
		e.preventDefault();
		if (next !== repeat) {
			showToast("Ulangan password baru tidak sama.", "error");
			return;
		}
		setBusy(true);
		const { ok, data } = await send("/api/admin/account", "PUT", {
			currentPassword: current,
			newPassword: next
		});
		if (!ok) {
			setBusy(false);
			showToast(data.error ?? "Gagal mengganti password.", "error");
			return;
		}
		setCurrent("");
		setNext("");
		setRepeat("");
		setDone(true);
		onDone();
	}
	return /* @__PURE__ */ jsxs("section", {
		className: "mb-10",
		children: [
			/* @__PURE__ */ jsx("h2", {
				className: "font-display font-bold text-[var(--color-absolute-zero)] mb-1",
				children: "Ganti Password"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-[13px] text-[var(--color-graphite)] mb-1",
				children: me.passwordRules
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-[13px] text-[var(--color-graphite)] mb-3",
				children: "Setelah password berhasil diganti, sesi di semua perangkat (termasuk ini) akan berakhir dan Anda perlu masuk kembali dengan password baru."
			}),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: submit,
				className: "flex flex-col gap-3 max-w-[400px]",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						htmlFor: "pw-current",
						className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1",
						children: me.setup === "password" ? "Password sementara" : "Password saat ini"
					}), /* @__PURE__ */ jsx("input", {
						id: "pw-current",
						type: "password",
						autoComplete: "current-password",
						value: current,
						onChange: (e) => setCurrent(e.target.value),
						required: true,
						className: input
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
						htmlFor: "pw-new",
						className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1",
						children: [
							"Password baru (minimal ",
							me.passwordMinLength,
							" karakter)"
						]
					}), /* @__PURE__ */ jsx("input", {
						id: "pw-new",
						type: "password",
						autoComplete: "new-password",
						value: next,
						onChange: (e) => setNext(e.target.value),
						required: true,
						minLength: me.passwordMinLength,
						className: input
					})] }),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
						htmlFor: "pw-repeat",
						className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1",
						children: "Ulangi password baru"
					}), /* @__PURE__ */ jsx("input", {
						id: "pw-repeat",
						type: "password",
						autoComplete: "new-password",
						value: repeat,
						onChange: (e) => setRepeat(e.target.value),
						required: true,
						className: input
					})] }),
					/* @__PURE__ */ jsx("button", {
						type: "submit",
						disabled: busy,
						className: `${primary} self-start`,
						children: done ? "Mengalihkan ke halaman login..." : busy ? "Menyimpan..." : "Ganti password"
					})
				]
			})
		]
	});
}
function LogoutEverywhere() {
	const router = useRouter();
	const [open, setOpen] = useState(false);
	const [busy, setBusy] = useState(false);
	return /* @__PURE__ */ jsxs("section", {
		className: "border-t border-[var(--color-outline-gray)] pt-6",
		children: [
			/* @__PURE__ */ jsx("h2", {
				className: "font-display font-bold text-[var(--color-absolute-zero)] mb-1",
				children: "Keluar dari semua perangkat"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-[13px] text-[var(--color-graphite)] mb-3",
				children: "Pakai kalau Anda pernah login di komputer lain (mis. komputer umum) dan lupa keluar."
			}),
			/* @__PURE__ */ jsx("button", {
				onClick: () => setOpen(true),
				className: secondary,
				children: "Keluar dari semua perangkat"
			}),
			/* @__PURE__ */ jsx(ActionDialog, {
				open,
				tier: 2,
				title: "Keluar dari semua perangkat?",
				consequences: ["Semua sesi login akun ini akan berakhir, termasuk di perangkat ini.", "Anda perlu login ulang dengan email dan password."],
				confirmLabel: "Keluar dari semua",
				busy,
				onConfirm: async () => {
					setBusy(true);
					await cmsFetch("/api/admin/account/logout-all", { method: "POST" });
					router.push("/admin/login");
					router.refresh();
				},
				onCancel: () => setOpen(false)
			})
		]
	});
}
//#endregion
export { AccountPage as default };

//# sourceMappingURL=page-NWaJX1-n.js.map