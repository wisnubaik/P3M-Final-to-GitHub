import { useEffect, useRef } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { AnimatePresence, motion } from "framer-motion";
//#region resources/js/components/admin/ConfirmDialog.tsx
function ConfirmDialog({ open, title, message, confirmLabel = "Hapus", danger = true, onConfirm, onCancel }) {
	const confirmRef = useRef(null);
	useEffect(() => {
		if (open) confirmRef.current?.focus();
	}, [open]);
	useEffect(() => {
		if (!open) return;
		function onKey(e) {
			if (e.key === "Escape") onCancel();
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);
	return /* @__PURE__ */ jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsx(motion.div, {
		initial: { opacity: 0 },
		animate: { opacity: 1 },
		exit: { opacity: 0 },
		transition: { duration: .15 },
		role: "alertdialog",
		"aria-modal": "true",
		"aria-labelledby": "confirm-dialog-title",
		className: "fixed inset-0 bg-black/40 grid place-items-center z-[110] p-5",
		onClick: onCancel,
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
			className: "bg-white w-full max-w-[380px] p-6",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ jsx("h3", {
					id: "confirm-dialog-title",
					className: "font-display font-bold text-lg text-[var(--color-absolute-zero)] mb-2",
					children: title
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-sm text-[var(--color-graphite)] mb-5",
					children: message
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex gap-3 justify-end",
					children: [/* @__PURE__ */ jsx("button", {
						onClick: onCancel,
						className: "text-sm font-medium text-[var(--color-graphite)] px-4 py-2 hover:bg-[var(--color-whisper-white)] transition-colors",
						children: "Batal"
					}), /* @__PURE__ */ jsx("button", {
						ref: confirmRef,
						onClick: onConfirm,
						className: `text-white text-sm font-semibold px-4 py-2 transition-colors ${danger ? "bg-[var(--color-rose-600)] hover:bg-[#b8323f]" : "bg-[var(--color-absolute-zero)] hover:bg-black"}`,
						children: confirmLabel
					})]
				})
			]
		})
	}) });
}
//#endregion
export { ConfirmDialog as t };

//# sourceMappingURL=ConfirmDialog-BrdWjo9Z.js.map