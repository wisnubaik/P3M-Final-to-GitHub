import { jsx } from "react/jsx-runtime";
import { motion } from "framer-motion";
//#region resources/js/components/animation/Reveal.tsx
var offsets = {
	up: {
		x: 0,
		y: 32
	},
	down: {
		x: 0,
		y: -32
	},
	left: {
		x: 32,
		y: 0
	},
	right: {
		x: -32,
		y: 0
	},
	scale: {
		x: 0,
		y: 0,
		scale: .92
	},
	none: {
		x: 0,
		y: 0
	}
};
function Reveal({ children, delay = 0, direction = "up", className, amount = .2 }) {
	const variants = {
		hidden: {
			opacity: 0,
			...offsets[direction]
		},
		visible: {
			opacity: 1,
			x: 0,
			y: 0,
			scale: 1,
			transition: {
				type: "spring",
				stiffness: 80,
				damping: 18,
				delay
			}
		}
	};
	return /* @__PURE__ */ jsx(motion.div, {
		variants,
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
//#endregion
export { Reveal as t };

//# sourceMappingURL=Reveal-BoF9AeBE.js.map