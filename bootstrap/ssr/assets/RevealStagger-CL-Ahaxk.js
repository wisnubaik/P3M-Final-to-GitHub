import { jsx } from "react/jsx-runtime";
import { motion } from "framer-motion";
//#region resources/js/components/animation/RevealStagger.tsx
var containerVariants = {
	hidden: {},
	visible: { transition: {
		staggerChildren: .08,
		delayChildren: .05
	} }
};
var itemVariants = {
	hidden: {
		opacity: 0,
		y: 24
	},
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			type: "spring",
			stiffness: 100,
			damping: 20
		}
	}
};
function StaggerContainer({ children, className, amount = 0 }) {
	return /* @__PURE__ */ jsx(motion.div, {
		variants: containerVariants,
		initial: "hidden",
		whileInView: "visible",
		viewport: {
			once: true,
			amount
		},
		className,
		children
	});
}
function StaggerItem({ children, className }) {
	return /* @__PURE__ */ jsx(motion.div, {
		variants: itemVariants,
		className,
		children
	});
}
//#endregion
export { StaggerItem as n, StaggerContainer as t };

//# sourceMappingURL=RevealStagger-CL-Ahaxk.js.map