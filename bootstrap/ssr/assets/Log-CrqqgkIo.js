import { t as AdminLayout } from "./AdminLayout-nMtRgeG_.js";
import { usePage } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Log.tsx
var ACTION_LABEL = {
	create: "Tambah",
	update: "Ubah",
	delete: "Hapus",
	restore: "Pulihkan",
	login: "Login",
	login_failed: "Login gagal"
};
var ACTION_COLOR = {
	create: "text-[var(--color-teal-600)]",
	update: "text-[var(--color-cosmic-candy)]",
	delete: "text-[var(--color-rose-600)]",
	restore: "text-[var(--color-teal-600)]",
	login: "text-[var(--color-graphite)]",
	login_failed: "text-[var(--color-rose-600)]"
};
function formatDate(d) {
	return new Intl.DateTimeFormat("id-ID", {
		day: "numeric",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	}).format(new Date(d));
}
function Page({ logs }) {
	const { auth } = usePage().props;
	const session = auth.user;
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("h1", {
			className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-1",
			children: "Activity Log"
		}),
		/* @__PURE__ */ jsx("p", {
			className: "text-sm text-[var(--color-graphite)] mb-6",
			children: session.role === "SUPERADMIN" ? "100 aktivitas terakhir dari semua akun: siapa mengubah apa dan kapan." : "100 aktivitas terakhir dari akun Anda."
		}),
		logs.length === 0 ? /* @__PURE__ */ jsx("div", {
			className: "text-sm text-[var(--color-graphite)] py-8 text-center border border-dashed border-[var(--color-outline-gray)]",
			children: "Belum ada aktivitas tercatat."
		}) : /* @__PURE__ */ jsx("div", {
			className: "border border-[var(--color-outline-gray)] overflow-x-auto",
			children: /* @__PURE__ */ jsxs("table", {
				className: "w-full text-sm min-w-[600px]",
				children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
					className: "bg-[var(--color-whisper-white)] border-b border-[var(--color-outline-gray)]",
					children: [
						/* @__PURE__ */ jsx("th", {
							className: "text-left px-4 py-2.5 font-semibold text-[var(--color-graphite)]",
							children: "Waktu"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "text-left px-4 py-2.5 font-semibold text-[var(--color-graphite)]",
							children: "Akun"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "text-left px-4 py-2.5 font-semibold text-[var(--color-graphite)]",
							children: "Aksi"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "text-left px-4 py-2.5 font-semibold text-[var(--color-graphite)]",
							children: "Resource"
						}),
						/* @__PURE__ */ jsx("th", {
							className: "text-left px-4 py-2.5 font-semibold text-[var(--color-graphite)]",
							children: "Detail"
						})
					]
				}) }), /* @__PURE__ */ jsx("tbody", { children: logs.map((log) => /* @__PURE__ */ jsxs("tr", {
					className: "border-b border-[var(--color-outline-gray)] last:border-0",
					children: [
						/* @__PURE__ */ jsx("td", {
							className: "px-4 py-2.5 text-[var(--color-graphite)] whitespace-nowrap",
							children: formatDate(log.createdAt)
						}),
						/* @__PURE__ */ jsx("td", {
							className: "px-4 py-2.5 text-[var(--color-absolute-zero)] font-medium",
							children: log.username
						}),
						/* @__PURE__ */ jsx("td", {
							className: `px-4 py-2.5 font-medium ${ACTION_COLOR[log.action] ?? ""}`,
							children: ACTION_LABEL[log.action] ?? log.action
						}),
						/* @__PURE__ */ jsx("td", {
							className: "px-4 py-2.5 text-[var(--color-graphite)]",
							children: log.resource
						}),
						/* @__PURE__ */ jsx("td", {
							className: "px-4 py-2.5 text-[var(--color-graphite)] max-w-[280px] truncate",
							children: log.detail
						})
					]
				}, log.id)) })]
			})
		})
	] });
}
function Log(props) {
	return /* @__PURE__ */ jsx(AdminLayout, { children: /* @__PURE__ */ jsx(Page, { ...props }) });
}
//#endregion
export { Log as default };

//# sourceMappingURL=Log-CrqqgkIo.js.map