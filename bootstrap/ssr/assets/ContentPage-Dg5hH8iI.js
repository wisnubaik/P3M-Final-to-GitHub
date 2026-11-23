import { t as SiteLayout } from "./SiteLayout-lFU5jqVk.js";
import Page from "./hubungi-DEHH0bnu.js";
import Page$1 from "./profil-Zap_MEFG.js";
import Page$2 from "./repository-D2OFwIqs.js";
import Page$3 from "./riset-grup-DSRLP7us.js";
import Page$4 from "./kegiatan-DtodjPB2.js";
import Page$5 from "./laporan-keuangan-DdPve1cv.js";
import Page$6 from "./luaran-Bc3rC69i.js";
import Page$7 from "./mitra-Bjcubopd.js";
import Page$8 from "./pengumuman-B68u82bF.js";
import Page$9 from "./sinta-3x4Ek7AA.js";
import Page$10 from "./tkt-Br82CXe9.js";
import Page$11 from "./asesmen-BWTqhtQ6.js";
import Page$12 from "./ki-DLzEyV0m.js";
import Page$13 from "./monev-Baxx0j_w.js";
import Page$14 from "./panduan-B1Y8AMD2.js";
import Page$15 from "./semhas-D07OBlly.js";
import { jsx } from "react/jsx-runtime";
//#region resources/js/Pages/Public/ContentPage.tsx
var pages = {
	"hubungi": Page,
	"profil": Page$1,
	"repository": Page$2,
	"riset-grup": Page$3,
	"kegiatan": Page$4,
	"laporan-keuangan": Page$5,
	"luaran": Page$6,
	"mitra": Page$7,
	"pengumuman": Page$8,
	"sinta": Page$9,
	"tkt": Page$10,
	"asesmen": Page$11,
	"ki": Page$12,
	"monev": Page$13,
	"panduan": Page$14,
	"semhas": Page$15
};
function ContentPage(props) {
	const Page = pages[props.page];
	return /* @__PURE__ */ jsx(SiteLayout, { children: /* @__PURE__ */ jsx(Page, { ...props }) });
}
//#endregion
export { ContentPage as default };

//# sourceMappingURL=ContentPage-Dg5hH8iI.js.map