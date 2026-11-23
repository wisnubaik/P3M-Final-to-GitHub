import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import { renderToString } from "react-dom/server";
//#region resources/js/app.tsx
var renderPromise = createInertiaApp({
	resolve: async (name, page) => {
		const pages = /* #__PURE__ */ Object.assign({
			"./Pages/Admin/Account.tsx": () => import("./assets/Account-By2b1DHF.js"),
			"./Pages/Admin/Content.tsx": () => import("./assets/Content-B1g2ry-r.js"),
			"./Pages/Admin/Dashboard.tsx": () => import("./assets/Dashboard-37GsXMw6.js"),
			"./Pages/Admin/Editors/acara-periode/page.tsx": () => import("./assets/page-DwWd2ahL.js"),
			"./Pages/Admin/Editors/akun/page.tsx": () => import("./assets/page-NWaJX1-n.js"),
			"./Pages/Admin/Editors/arsip/BlockView.tsx": () => import("./assets/BlockView-BK8rHngu.js").then((n) => n.n),
			"./Pages/Admin/Editors/arsip/MetaTree.tsx": () => import("./assets/MetaTree-4vew9cF3.js").then((n) => n.n),
			"./Pages/Admin/Editors/arsip/page.tsx": () => import("./assets/page-tJNHf3PT.js"),
			"./Pages/Admin/Editors/asesmen/page.tsx": () => import("./assets/page-DGINy1AU.js"),
			"./Pages/Admin/Editors/beranda/page.tsx": () => import("./assets/page-B2DLBJCo.js"),
			"./Pages/Admin/Editors/dokumen-informasi/page.tsx": () => import("./assets/page-CMyY2pWp.js"),
			"./Pages/Admin/Editors/dokumen-layanan/page.tsx": () => import("./assets/page-q53bKnbo.js"),
			"./Pages/Admin/Editors/dokumen-repository/page.tsx": () => import("./assets/page-Dxr84WJb.js"),
			"./Pages/Admin/Editors/hero/page.tsx": () => import("./assets/page-DTxuoowG.js"),
			"./Pages/Admin/Editors/hub-cards/page.tsx": () => import("./assets/page-MYABGUJP.js"),
			"./Pages/Admin/Editors/kegiatan/page.tsx": () => import("./assets/page-iMvyiswx.js"),
			"./Pages/Admin/Editors/kelola-akun/page.tsx": () => import("./assets/page-nlw9yK96.js"),
			"./Pages/Admin/Editors/ki-karya/page.tsx": () => import("./assets/page-DU4L3JuC.js"),
			"./Pages/Admin/Editors/monev-slot/page.tsx": () => import("./assets/page-H0avjwVo.js"),
			"./Pages/Admin/Editors/pbl/page.tsx": () => import("./assets/page-Cc0syzXt.js"),
			"./Pages/Admin/Editors/pemenang/page.tsx": () => import("./assets/page-DUy-NtvB.js"),
			"./Pages/Admin/Editors/pengaturan/page.tsx": () => import("./assets/page-DHjNt5za.js"),
			"./Pages/Admin/Editors/pengumuman/page.tsx": () => import("./assets/page-BTmw3GRQ.js"),
			"./Pages/Admin/Editors/profil/page.tsx": () => import("./assets/page-CknYI4J5.js"),
			"./Pages/Admin/Editors/quick-access/page.tsx": () => import("./assets/page-DFosK3yc.js"),
			"./Pages/Admin/Editors/riset-entries/page.tsx": () => import("./assets/page-eEi-lRj_.js"),
			"./Pages/Admin/Editors/riset-grup/page.tsx": () => import("./assets/page-Bdj1mhhW.js"),
			"./Pages/Admin/Editors/tautan-pengusulan/page.tsx": () => import("./assets/page-DCxiZWUP.js"),
			"./Pages/Admin/Editors/tim/page.tsx": () => import("./assets/page-BDyFD4ZJ.js"),
			"./Pages/Admin/Log.tsx": () => import("./assets/Log-CrqqgkIo.js"),
			"./Pages/Admin/Research.tsx": () => import("./assets/Research-DP9sAtGX.js"),
			"./Pages/Auth/Login.tsx": () => import("./assets/Login-DiYOoR5e.js"),
			"./Pages/Home.tsx": () => import("./assets/Home-CidJifZQ.js"),
			"./Pages/Public/ContentPage.tsx": () => import("./assets/ContentPage-Dg5hH8iI.js"),
			"./Pages/Public/asesmen.tsx": () => import("./assets/asesmen-BWTqhtQ6.js"),
			"./Pages/Public/hubungi.tsx": () => import("./assets/hubungi-DEHH0bnu.js"),
			"./Pages/Public/kegiatan.tsx": () => import("./assets/kegiatan-DtodjPB2.js"),
			"./Pages/Public/ki.tsx": () => import("./assets/ki-DLzEyV0m.js"),
			"./Pages/Public/laporan-keuangan.tsx": () => import("./assets/laporan-keuangan-DdPve1cv.js"),
			"./Pages/Public/luaran.tsx": () => import("./assets/luaran-Bc3rC69i.js"),
			"./Pages/Public/mitra.tsx": () => import("./assets/mitra-Bjcubopd.js"),
			"./Pages/Public/monev.tsx": () => import("./assets/monev-Baxx0j_w.js"),
			"./Pages/Public/panduan.tsx": () => import("./assets/panduan-B1Y8AMD2.js"),
			"./Pages/Public/pengumuman.tsx": () => import("./assets/pengumuman-B68u82bF.js"),
			"./Pages/Public/profil.tsx": () => import("./assets/profil-Zap_MEFG.js"),
			"./Pages/Public/repository.tsx": () => import("./assets/repository-D2OFwIqs.js"),
			"./Pages/Public/riset-grup.tsx": () => import("./assets/riset-grup-DSRLP7us.js"),
			"./Pages/Public/semhas.tsx": () => import("./assets/semhas-D07OBlly.js"),
			"./Pages/Public/sinta.tsx": () => import("./assets/sinta-3x4Ek7AA.js"),
			"./Pages/Public/tkt.tsx": () => import("./assets/tkt-Br82CXe9.js"),
			"./Pages/Research/Hub.tsx": () => import("./assets/Hub-CzlC9pB3.js"),
			"./Pages/Research/Show.tsx": () => import("./assets/Show-BcS4j-F_.js")
		});
		const module = await (pages[`./pages/${name}.tsx`] || pages[`./pages/${name}.jsx`] || pages[`./Pages/${name}.tsx`] || pages[`./Pages/${name}.jsx`])?.();
		if (!module) throw new Error(`Page not found: ${name}`);
		return module.default ?? module;
	},
	title: (title) => title ? title + ". P3M PNM" : "P3M Politeknik Negeri Madiun",
	progress: { color: "#1e63b8" }
});
renderPromise.catch((error) => console.error(error));
var renderPage = async (page) => {
	return (await renderPromise)(page, renderToString);
};
createServer(renderPage, { "host": "127.0.0.1" });
//#endregion
export { renderPage as default };

//# sourceMappingURL=app.js.map