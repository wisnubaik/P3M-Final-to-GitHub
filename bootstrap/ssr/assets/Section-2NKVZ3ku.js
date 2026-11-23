import { t as cn } from "./cn-S1miKZq8.js";
import { jsx } from "react/jsx-runtime";
//#region resources/js/components/ui/Section.tsx
function Section({ children, variant = "default", className, id }) {
	return /* @__PURE__ */ jsx("section", {
		id,
		className: cn("py-12 md:py-16 lg:py-24", variant === "default" && "bg-[var(--color-alabaster)]", variant === "soft" && "bg-[var(--color-whisper-white)]", variant === "navy" && "bg-[var(--color-blackhole)] text-white", className),
		children: /* @__PURE__ */ jsx("div", {
			className: "max-w-[1280px] mx-auto px-5 md:px-14",
			children
		})
	});
}
//#endregion
export { Section as t };

//# sourceMappingURL=Section-2NKVZ3ku.js.map