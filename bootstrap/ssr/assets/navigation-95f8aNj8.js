import { router, usePage } from "@inertiajs/react";
//#region resources/js/lib/navigation.ts
function usePathname() {
	return usePage().url.split("?")[0];
}
function useSearchParams() {
	return new URLSearchParams(usePage().url.split("?")[1] ?? "");
}
function useRouter() {
	return {
		push: (url) => router.visit(url),
		replace: (url, options) => router.visit(url, {
			replace: true,
			preserveScroll: options?.scroll === false
		}),
		refresh: () => router.reload()
	};
}
//#endregion
export { useRouter as n, useSearchParams as r, usePathname as t };

//# sourceMappingURL=navigation-95f8aNj8.js.map