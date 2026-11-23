import { createContext, useContext } from "react";
import { jsx } from "react/jsx-runtime";
//#region resources/js/components/admin/AdminSessionContext.tsx
var Ctx = createContext(null);
function AdminSessionProvider({ value, children }) {
	return /* @__PURE__ */ jsx(Ctx.Provider, {
		value,
		children
	});
}
/** Data akun yang sedang login. Hanya untuk tampilan: penjaga sebenarnya ada di API. */
function useAdminSession() {
	const v = useContext(Ctx);
	if (!v) throw new Error("useAdminSession harus dipakai di dalam layout admin");
	return v;
}
/** Versi aman (null kalau di luar layout admin). */
function useOptionalAdminSession() {
	return useContext(Ctx);
}
//#endregion
export { useAdminSession as n, useOptionalAdminSession as r, AdminSessionProvider as t };

//# sourceMappingURL=AdminSessionContext-HUu7NNpo.js.map