import { useEffect, useId, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { AnimatePresence, motion } from "framer-motion";
//#region resources/js/components/admin/ActionDialog.tsx
function ActionDialog({ open, tier, title, consequences, confirmLabel, targetEmail, busy = false, error, onConfirm, onCancel }) {
	const [confirmEmail, setConfirmEmail] = useState("");
	const [password, setPassword] = useState("");
	const firstRef = useRef(null);
	const cancelRef = useRef(null);
	const ids = useId();
	useEffect(() => {
		if (!open) return;
		setConfirmEmail("");
		setPassword("");
		setTimeout(() => (tier === 3 ? firstRef.current : cancelRef.current)?.focus(), 50);
		function onKey(e) {
			if (e.key === "Escape" && !busy) onCancel();
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);
	const emailMatches = tier !== 3 || confirmEmail.trim().toLowerCase() === (targetEmail ?? "").toLowerCase();
	const ready = tier === 2 || emailMatches && password.length > 0;
	return /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsx(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: .15 },
		role: "alertdialog",
		"aria-modal": "true",
		"aria-labelledby": `${ids}-title`,
		className: "fixed inset-0 bg-black/50 grid place-items-center z-[120] p-5",
		onClick: () => !busy && onCancel(),
		children: /* @__PURE__ */ jsxs(motion.form, {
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
			transition: { duration: .18 },
			className: "bg-white w-full max-w-[460px] border-t-4 border-[var(--color-rose-600)]",
			onClick: (e) => e.stopPropagation(),
			onSubmit: (e) => {
				e.preventDefault();
				if (ready && !busy) onConfirm({
					confirmEmail: confirmEmail.trim(),
					password
				});
			},
			children: [/* @__PURE__ */ jsxs("div", {
				className: "p-6",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "text-[11px] font-bold uppercase tracking-wider text-[var(--color-rose-600)] mb-1",
						children: tier === 3 ? "Tindakan sangat berisiko" : "Tindakan berisiko"
					}),
					/* @__PURE__ */ jsx("h3", {
						id: `${ids}-title`,
						className: "font-display font-bold text-lg text-[var(--color-absolute-zero)] mb-3",
						children: title
					}),
					/* @__PURE__ */ jsx("ul", {
						className: "text-sm text-[var(--color-graphite)] list-disc pl-5 space-y-1.5 mb-5",
						children: consequences.map((c) => /* @__PURE__ */ jsx("li", { children: c }, c))
					}),
					tier === 3 && /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-3 mb-2",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("label", {
							htmlFor: `${ids}-email`,
							className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1",
							children: ["Ketik ulang email akun: ", /* @__PURE__ */ jsx("b", {
								className: "text-[var(--color-absolute-zero)] break-all",
								children: targetEmail
							})]
						}), /* @__PURE__ */ jsx("input", {
							id: `${ids}-email`,
							ref: firstRef,
							value: confirmEmail,
							onChange: (e) => setConfirmEmail(e.target.value),
							autoComplete: "off",
							spellCheck: false,
							className: "w-full border border-[var(--color-outline-gray)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-rose-600)]"
						})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
							htmlFor: `${ids}-pw`,
							className: "block text-[13px] font-medium text-[var(--color-graphite)] mb-1",
							children: "Password Anda"
						}), /* @__PURE__ */ jsx("input", {
							id: `${ids}-pw`,
							type: "password",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							autoComplete: "current-password",
							className: "w-full border border-[var(--color-outline-gray)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-rose-600)]"
						})] })]
					}),
					error && /* @__PURE__ */ jsx("div", {
						role: "alert",
						className: "text-sm text-[var(--color-rose-600)] mt-3 whitespace-pre-line",
						children: error
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex gap-3 justify-end px-6 py-4 bg-[var(--color-whisper-white)] border-t border-[var(--color-outline-gray)]",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					ref: cancelRef,
					onClick: onCancel,
					disabled: busy,
					className: "text-sm font-medium text-[var(--color-graphite)] px-4 py-2 hover:bg-white transition-colors disabled:opacity-50",
					children: "Batal"
				}), /* @__PURE__ */ jsx("button", {
					type: "submit",
					disabled: !ready || busy,
					className: "text-white text-sm font-semibold px-4 py-2 bg-[var(--color-rose-600)] hover:bg-[#b8323f] transition-colors disabled:opacity-40 disabled:cursor-not-allowed",
					children: busy ? "Memproses..." : confirmLabel
				})]
			})]
		})
	}) });
}
//#endregion
export { ActionDialog as t };

//# sourceMappingURL=ActionDialog-CNXrKzgk.js.map