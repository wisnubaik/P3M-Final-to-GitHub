import { createContext, useCallback, useContext, useRef, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/lib/cms-fetch.ts
/** Same-origin session requests, including Laravel's CSRF protection. */
async function cmsFetch(url, options = {}) {
	const headers = new Headers(options.headers);
	headers.set("Accept", "application/json");
	const token = document.cookie.split("; ").find((value) => value.startsWith("XSRF-TOKEN="))?.slice(11);
	if (token) headers.set("X-XSRF-TOKEN", decodeURIComponent(token));
	const response = await fetch(url, {
		...options,
		headers,
		credentials: "same-origin"
	});
	if ([401, 419].includes(response.status)) window.dispatchEvent(new Event("admin-session-expired"));
	if (!response.ok && response.headers.get("content-type")?.includes("application/json")) {
		const data = await response.clone().json();
		return new Response(JSON.stringify({
			...data,
			error: data.error ?? data.message
		}), {
			status: response.status,
			headers: response.headers
		});
	}
	return response;
}
//#endregion
//#region resources/js/components/admin/Toast.tsx
var ToastContext = createContext(null);
function useToast() {
	const ctx = useContext(ToastContext);
	if (!ctx) throw new Error("useToast harus dipakai di dalam <ToastProvider>");
	return ctx;
}
function ToastProvider({ children }) {
	const [toasts, setToasts] = useState([]);
	const idRef = useRef(0);
	const showToast = useCallback((message, kind = "success") => {
		const id = ++idRef.current;
		setToasts((t) => [...t, {
			id,
			message,
			kind
		}]);
		setTimeout(() => {
			setToasts((t) => t.filter((x) => x.id !== id));
		}, 3500);
	}, []);
	return /* @__PURE__ */ jsxs(ToastContext.Provider, {
		value: { showToast },
		children: [children, /* @__PURE__ */ jsx("div", {
			"aria-live": "polite",
			"aria-atomic": "true",
			className: "fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-[320px]",
			children: toasts.map((t) => /* @__PURE__ */ jsx("div", {
				role: "status",
				className: `px-4 py-3 text-sm font-medium text-white shadow-lg ${t.kind === "error" ? "bg-[var(--color-rose-600)]" : "bg-[var(--color-absolute-zero)]"}`,
				children: t.message
			}, t.id))
		})]
	});
}
//#endregion
export { useToast as n, cmsFetch as r, ToastProvider as t };

//# sourceMappingURL=Toast-CstCxzCF.js.map