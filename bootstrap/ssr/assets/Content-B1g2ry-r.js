import { t as AdminLayout } from "./AdminLayout-nMtRgeG_.js";
import Page from "./page-DwWd2ahL.js";
import ArsipAdminPage from "./page-tJNHf3PT.js";
import Page$1 from "./page-DGINy1AU.js";
import HomeAdminPage from "./page-B2DLBJCo.js";
import Page$2 from "./page-CMyY2pWp.js";
import Page$3 from "./page-q53bKnbo.js";
import Page$4 from "./page-Dxr84WJb.js";
import HeroAdminPage from "./page-DTxuoowG.js";
import HubCardsAdminPage from "./page-MYABGUJP.js";
import Page$5 from "./page-iMvyiswx.js";
import Page$6 from "./page-DU4L3JuC.js";
import Page$7 from "./page-H0avjwVo.js";
import Page$8 from "./page-Cc0syzXt.js";
import Page$9 from "./page-DUy-NtvB.js";
import SettingsAdminPage from "./page-DHjNt5za.js";
import Page$10 from "./page-BTmw3GRQ.js";
import ProfilAdminPage from "./page-CknYI4J5.js";
import QuickAccessAdminPage from "./page-DFosK3yc.js";
import Page$11 from "./page-eEi-lRj_.js";
import Page$12 from "./page-Bdj1mhhW.js";
import Page$13 from "./page-DCxiZWUP.js";
import Page$14 from "./page-BDyFD4ZJ.js";
import AccountPage from "./page-NWaJX1-n.js";
import KelolaAkunPage from "./page-nlw9yK96.js";
import { jsx } from "react/jsx-runtime";
//#region resources/js/Pages/Admin/Content.tsx
var pages = {
	"akun": AccountPage,
	"kelola-akun": KelolaAkunPage,
	"acara-periode": Page,
	"arsip": ArsipAdminPage,
	"asesmen": Page$1,
	"beranda": HomeAdminPage,
	"dokumen-informasi": Page$2,
	"dokumen-layanan": Page$3,
	"dokumen-repository": Page$4,
	"hero": HeroAdminPage,
	"hub-cards": HubCardsAdminPage,
	"kegiatan": Page$5,
	"ki-karya": Page$6,
	"monev-slot": Page$7,
	"pbl": Page$8,
	"pemenang": Page$9,
	"pengaturan": SettingsAdminPage,
	"pengumuman": Page$10,
	"profil": ProfilAdminPage,
	"quick-access": QuickAccessAdminPage,
	"riset-entries": Page$11,
	"riset-grup": Page$12,
	"tautan-pengusulan": Page$13,
	"tim": Page$14
};
function Content({ page }) {
	const Page = pages[page];
	return /* @__PURE__ */ jsx(AdminLayout, { children: /* @__PURE__ */ jsx(Page, {}) });
}
//#endregion
export { Content as default };

//# sourceMappingURL=Content-B1g2ry-r.js.map