import { t as ResourceEditor } from "./ResourceEditor-DXQXpV8k.js";
import { t as PageMediaEditor } from "./PageMediaEditor-BCULzMYe.js";
import { Link } from "@inertiajs/react";
import { useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Editors/beranda/page.tsx
var RECAP = [
	["rekap-batch-1-penelitian", "Proposal Penelitian Batch I"],
	["rekap-batch-1-pkm", "Proposal PkM Batch I"],
	["rekap-batch-2-penelitian", "Proposal Penelitian Batch II"],
	["rekap-batch-2-pkm", "Proposal PkM Batch II"],
	["diterima-batch-2", "Diterima Batch II"],
	["ppm-internal-2026", "PPM Internal 2026"],
	["pendanaan-resmi-2026", "Rekap Pendanaan 2026"]
];
var TEXTS = [["home-agenda", "Agenda Berjalan"], ["home-rekap-catatan", "Keterangan Rekap"]];
function HomeAdminPage() {
	const [tab, setTab] = useState("home-agenda");
	const [group, setGroup] = useState(RECAP[0][0]);
	const tabs = [
		...TEXTS,
		["rekap", "Rekap Angka"],
		["prodi", "Program Studi"]
	];
	return /* @__PURE__ */ jsxs("div", { children: [
		/* @__PURE__ */ jsx("h1", {
			className: "font-display text-2xl font-bold mb-2",
			children: "Konten Beranda"
		}),
		/* @__PURE__ */ jsx("p", {
			className: "text-sm text-[var(--color-graphite)] mb-4",
			children: "Kelola agenda, rekap proposal, keterangan rekap, dan program studi di beranda. Perbarui angka berdasarkan dokumen resmi; perubahan dicatat di log aktivitas."
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "flex flex-wrap gap-4 text-sm underline mb-6",
			children: [
				/* @__PURE__ */ jsx(Link, {
					href: "/admin/hero",
					children: "Hero"
				}),
				/* @__PURE__ */ jsx(Link, {
					href: "/admin/quick-access",
					children: "Akses cepat"
				}),
				/* @__PURE__ */ jsx(Link, {
					href: "/admin/pemenang",
					children: "Pemenang hibah"
				}),
				/* @__PURE__ */ jsx(Link, {
					href: "/admin/pengumuman",
					children: "Pengumuman"
				})
			]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "flex flex-wrap gap-2 mb-6",
			children: tabs.map(([key, label]) => /* @__PURE__ */ jsx("button", {
				onClick: () => setTab(key),
				className: `px-3 py-2 border text-sm ${tab === key ? "bg-[var(--color-absolute-zero)] text-white" : "bg-white"}`,
				children: label
			}, key))
		}),
		tab === "rekap" ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("label", {
			className: "block mb-4",
			children: ["Kelompok rekap ", /* @__PURE__ */ jsx("select", {
				value: group,
				onChange: (e) => setGroup(e.target.value),
				className: "border p-2 ml-2",
				children: RECAP.map(([key, label]) => /* @__PURE__ */ jsx("option", {
					value: key,
					children: label
				}, key))
			})]
		}), /* @__PURE__ */ jsx(ResourceEditor, {
			hasPublished: true,
			apiPath: "/api/admin/stat-entries",
			listPath: `/api/admin/stat-entries?group=${group}`,
			extraFields: { group },
			title: RECAP.find((r) => r[0] === group)[1],
			publicHref: "/",
			fields: [{
				key: "label",
				label: "Kategori",
				required: true
			}, {
				key: "value",
				label: "Jumlah judul",
				type: "number",
				required: true
			}]
		}, group)] }) : tab === "prodi" ? /* @__PURE__ */ jsx(PageMediaEditor, {
			section: "home-prodi",
			title: "Program studi",
			publicHref: "/",
			groups: ["Program D-IV", "Program D-III"]
		}) : /* @__PURE__ */ jsx(ResourceEditor, {
			hasPublished: true,
			apiPath: "/api/admin/content-list",
			listPath: `/api/admin/content-list?section=${tab}`,
			extraFields: { section: tab },
			title: TEXTS.find((t) => t[0] === tab)[1],
			publicHref: "/",
			fields: [{
				key: "text",
				label: "Isi teks",
				type: "textarea",
				required: true
			}]
		}, tab)
	] });
}
//#endregion
export { HomeAdminPage as default };

//# sourceMappingURL=page-B2DLBJCo.js.map