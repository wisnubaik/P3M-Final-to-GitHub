import { Head, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/components/admin/PasswordInput.tsx
/**
* Kolom password dengan tombol pratinjau (tampilkan/sembunyikan).
* Bawaannya tersembunyi; tombol hanya mengubah `type` input, nilai tidak pernah
* disimpan atau dikirim ke tempat lain. Tombol punya label dan `aria-pressed`
* untuk pembaca layar.
*/
function PasswordInput({ inputClassName = "", ...props }) {
	const [visible, setVisible] = useState(false);
	return /* @__PURE__ */ jsxs("div", {
		className: "relative",
		children: [/* @__PURE__ */ jsx("input", {
			...props,
			type: visible ? "text" : "password",
			className: `${inputClassName} pr-11`
		}), /* @__PURE__ */ jsx("button", {
			type: "button",
			onClick: () => setVisible((v) => !v),
			"aria-label": visible ? "Sembunyikan password" : "Tampilkan password",
			"aria-pressed": visible,
			title: visible ? "Sembunyikan password" : "Tampilkan password",
			className: "absolute inset-y-0 right-0 grid w-11 place-items-center text-[var(--color-graphite)] hover:text-[var(--color-absolute-zero)] focus-visible:outline-2 focus-visible:outline-[var(--color-absolute-zero)]",
			children: visible ? /* @__PURE__ */ jsx(EyeOff, {
				size: 18,
				"aria-hidden": "true"
			}) : /* @__PURE__ */ jsx(Eye, {
				size: 18,
				"aria-hidden": "true"
			})
		})]
	});
}
//#endregion
//#region resources/js/Pages/Auth/Login.tsx
var inputClass = "w-full border border-[var(--color-outline-gray)] px-3 py-2.5 text-sm focus:outline-none focus:border-[var(--color-absolute-zero)]";
var buttonClass = "mt-2 bg-[var(--color-absolute-zero)] text-white font-semibold text-sm py-2.5 hover:bg-black transition-colors disabled:opacity-50";
var LOGIN_NOTICES = {
	"password-changed": "Password berhasil diubah. Demi keamanan, sesi Anda telah diakhiri di semua perangkat. Silakan masuk kembali dengan password baru.",
	"session-ended": "Sesi Anda telah berakhir. Silakan masuk kembali untuk melanjutkan."
};
function Login() {
	const reason = new URLSearchParams(usePage().url.split("?")[1] ?? "").get("reason");
	const notice = reason ? LOGIN_NOTICES[reason] : void 0;
	const form = useForm({
		email: "",
		password: ""
	});
	function submit(event) {
		event.preventDefault();
		form.post("/admin/login", { onFinish: () => form.reset("password") });
	}
	return /* @__PURE__ */ jsxs("main", {
		className: "min-h-screen grid place-items-center bg-[var(--color-whisper-white)] px-5",
		children: [/* @__PURE__ */ jsx(Head, {
			title: "Login Admin",
			children: /* @__PURE__ */ jsx("meta", {
				name: "robots",
				content: "noindex,nofollow"
			})
		}), /* @__PURE__ */ jsxs("form", {
			onSubmit: submit,
			className: "w-full max-w-[380px] bg-white border border-[var(--color-outline-gray)] p-8",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-6",
					children: [/* @__PURE__ */ jsx("h1", {
						className: "font-display text-xl font-bold text-[var(--color-absolute-zero)]",
						children: "P3M Admin"
					}), /* @__PURE__ */ jsx("p", {
						className: "text-sm text-[var(--color-graphite)] mt-1",
						children: "Masuk untuk mengelola konten situs."
					})]
				}),
				notice && /* @__PURE__ */ jsx("div", {
					role: "status",
					className: "mb-5 border-l-4 border-[var(--color-cosmic-candy)] bg-[var(--color-whisper-white)] p-3 text-[13px] text-[var(--color-absolute-zero)]",
					children: notice
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-col gap-4",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "email",
							className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1.5",
							children: "Email"
						}), /* @__PURE__ */ jsx("input", {
							id: "email",
							type: "email",
							inputMode: "email",
							autoComplete: "username",
							spellCheck: false,
							autoFocus: true,
							required: true,
							value: form.data.email,
							onChange: (e) => form.setData("email", e.target.value),
							className: inputClass
						})] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: "password",
							className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1.5",
							children: "Password"
						}), /* @__PURE__ */ jsx(PasswordInput, {
							id: "password",
							autoComplete: "current-password",
							required: true,
							value: form.data.password,
							onChange: (e) => form.setData("password", e.target.value),
							inputClassName: inputClass
						})] }),
						(form.errors.email || form.errors.password) && /* @__PURE__ */ jsx("div", {
							role: "alert",
							className: "text-sm text-[var(--color-rose-600)]",
							children: form.errors.email || form.errors.password
						}),
						/* @__PURE__ */ jsx("button", {
							type: "submit",
							disabled: form.processing,
							className: buttonClass,
							children: form.processing ? "Memproses..." : "Masuk"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-[12px] text-[var(--color-graphite)] text-center",
							children: "Lupa password? Hubungi superadmin P3M."
						})
					]
				})
			]
		})]
	});
}
//#endregion
export { Login as default };

//# sourceMappingURL=Login-DiYOoR5e.js.map