import { t as AdminLayout } from "./AdminLayout-nMtRgeG_.js";
import { Head, useForm, usePage } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Account.tsx
function Account() {
	const { auth } = usePage().props;
	const form = useForm({
		current_password: "",
		password: "",
		password_confirmation: ""
	});
	function submit(event) {
		event.preventDefault();
		form.put("/admin/akun/password", {
			onSuccess: () => form.reset(),
			onError: () => form.reset("current_password")
		});
	}
	return /* @__PURE__ */ jsxs(AdminLayout, {
		title: "Akun Saya",
		children: [
			/* @__PURE__ */ jsx(Head, { title: "Akun Saya" }),
			auth.user?.mustChangePassword && /* @__PURE__ */ jsx("p", {
				role: "status",
				className: "bg-amber-50 border border-amber-200 p-4 mb-6",
				children: "Ganti password sementara sebelum mengakses pengelolaan konten."
			}),
			/* @__PURE__ */ jsxs("form", {
				onSubmit: submit,
				className: "bg-white border border-slate-200 rounded-xl p-6 max-w-xl space-y-5",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "font-bold text-xl",
						children: "Ganti password"
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "text-sm text-slate-500",
						children: [
							"Minimal ",
							auth.user?.role === "SUPERADMIN" ? 12 : 8,
							" karakter, maksimal 72 byte. Hindari password umum, nama, dan email Anda."
						]
					}),
					[
						["current_password", "Password saat ini"],
						["password", "Password baru"],
						["password_confirmation", "Ulangi password baru"]
					].map(([key, label]) => /* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [
							label,
							/* @__PURE__ */ jsx("input", {
								className: "cms-input",
								type: "password",
								autoComplete: key === "current_password" ? "current-password" : "new-password",
								required: true,
								value: form.data[key],
								onChange: (e) => form.setData(key, e.target.value)
							}),
							form.errors[key] && /* @__PURE__ */ jsx("span", {
								role: "alert",
								className: "cms-error",
								children: form.errors[key]
							})
						]
					}, key)),
					/* @__PURE__ */ jsx("button", {
						disabled: form.processing,
						className: "cms-button",
						children: "Simpan password"
					})
				]
			})
		]
	});
}
//#endregion
export { Account as default };

//# sourceMappingURL=Account-By2b1DHF.js.map