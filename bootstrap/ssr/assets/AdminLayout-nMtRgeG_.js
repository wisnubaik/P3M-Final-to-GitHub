import { n as useRouter, t as usePathname } from "./navigation-95f8aNj8.js";
import { r as cmsFetch, t as ToastProvider } from "./Toast-CstCxzCF.js";
import { n as useAdminSession, t as AdminSessionProvider } from "./AdminSessionContext-HUu7NNpo.js";
import { n as canOpenPage, t as ROLE_LABEL } from "./admin-access-CbLO31hR.js";
import { Head, Link, usePage } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { ArrowLeft, LogOut } from "lucide-react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
//#region resources/js/components/admin/LogoutButton.tsx
function LogoutButton() {
	const router = useRouter();
	const [busy, setBusy] = useState(false);
	async function logout() {
		setBusy(true);
		try {
			await cmsFetch("/api/admin/logout", { method: "POST" });
		} finally {
			router.push("/admin/login");
			router.refresh();
		}
	}
	return /* @__PURE__ */ jsxs("button", {
		type: "button",
		onClick: logout,
		disabled: busy,
		className: "flex w-full items-center justify-center gap-2 bg-[var(--color-rose-600)] px-3 py-2 text-[13px] font-semibold text-white transition hover:brightness-110 disabled:opacity-60",
		children: [/* @__PURE__ */ jsx(LogOut, {
			size: 15,
			"aria-hidden": "true"
		}), busy ? "Keluar..." : "Keluar"]
	});
}
//#endregion
//#region resources/js/components/admin/AdminSidebar.tsx
var NAV = [
	{
		group: "Umum",
		items: [{
			href: "/admin",
			label: "Ringkasan"
		}, {
			href: "/admin/pengaturan",
			label: "Pengaturan Situs"
		}]
	},
	{
		group: "Beranda",
		items: [
			{
				href: "/admin/hero",
				label: "Hero"
			},
			{
				href: "/admin/beranda",
				label: "Konten Beranda"
			},
			{
				href: "/admin/quick-access",
				label: "Quick Access"
			},
			{
				href: "/admin/tautan-pengusulan",
				label: "Tautan Pengusulan"
			}
		]
	},
	{
		group: "Penelitian & PkM",
		items: [
			{
				href: "/admin/riset-entries",
				label: "Data Penelitian & PkM"
			},
			{
				href: "/admin/riset-grup",
				label: "Riset Grup"
			},
			{
				href: "/admin/hub-cards",
				label: "Kartu Hub"
			},
			{
				href: "/admin/pemenang",
				label: "Pemenang Hibah"
			}
		]
	},
	{
		group: "Layanan",
		items: [
			{
				href: "/admin/monev-slot",
				label: "Jadwal Monev & Semhas"
			},
			{
				href: "/admin/acara-periode",
				label: "Kelola Periode Acara"
			},
			{
				href: "/admin/ki-karya",
				label: "Karya Kekayaan Intelektual"
			},
			{
				href: "/admin/asesmen",
				label: "Kelola Asesmen Lapangan"
			},
			{
				href: "/admin/dokumen-layanan",
				label: "Kelola Dokumen Layanan"
			}
		]
	},
	{
		group: "Informasi",
		items: [
			{
				href: "/admin/pengumuman",
				label: "Kelola Pengumuman"
			},
			{
				href: "/admin/pbl",
				label: "Proyek PBL"
			},
			{
				href: "/admin/kegiatan",
				label: "Kelola Kegiatan"
			},
			{
				href: "/admin/dokumen-informasi",
				label: "Kelola Dokumen Informasi"
			}
		]
	},
	{
		group: "Repository",
		items: [{
			href: "/admin/dokumen-repository",
			label: "Kelola Dokumen Repository"
		}]
	},
	{
		group: "Kelola",
		items: [
			{
				href: "/admin/profil",
				label: "Halaman Profil"
			},
			{
				href: "/admin/tim",
				label: "Tim P3M"
			},
			{
				href: "/admin/arsip",
				label: "Data Internal P3M-PNM"
			}
		]
	},
	{
		group: "Akun",
		items: [
			{
				href: "/admin/akun",
				label: "Akun Saya"
			},
			{
				href: "/admin/kelola-akun",
				label: "Kelola Akun"
			},
			{
				href: "/admin/log",
				label: "Activity Log"
			}
		]
	}
];
function NavLinks({ pathname, onLinkClick, role, setupOnly }) {
	const groups = NAV.map((g) => ({
		...g,
		items: g.items.filter((s) => setupOnly ? s.href === "/admin/akun" : canOpenPage(role, s.href))
	})).filter((g) => g.items.length > 0);
	return /* @__PURE__ */ jsx("nav", {
		className: "flex flex-col gap-0.5",
		children: groups.map((g) => /* @__PURE__ */ jsxs("div", {
			className: "mb-3",
			children: [/* @__PURE__ */ jsx("div", {
				className: "text-[11px] font-semibold tracking-wider text-white/40 uppercase px-3 pt-3 pb-1.5",
				children: g.group
			}), g.items.map((s) => {
				const active = s.href === "/admin" ? pathname === "/admin" : pathname?.startsWith(s.href);
				return /* @__PURE__ */ jsx(Link, {
					href: s.href,
					onClick: onLinkClick,
					className: `text-[13px] px-3 py-1.5 transition-colors block ${active ? "bg-white/10 text-white font-medium border-l-2 border-[var(--color-cosmic-candy)]" : "text-white/70 hover:text-white hover:bg-white/5 border-l-2 border-transparent"}`,
					children: s.label
				}, s.href);
			})]
		}, g.group))
	});
}
function AccountBadge() {
	const me = useAdminSession();
	return /* @__PURE__ */ jsxs("div", {
		className: "mb-3 pb-4 border-b border-white/10",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "text-[13px] font-medium text-white truncate",
				title: me.email,
				children: me.name
			}),
			/* @__PURE__ */ jsx("div", {
				className: "text-[11px] text-white/50 truncate",
				children: me.email
			}),
			/* @__PURE__ */ jsx("span", {
				className: `inline-block mt-2 text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 ${me.role === "SUPERADMIN" ? "bg-[var(--color-cosmic-candy)] text-white" : "bg-white/15 text-white"}`,
				children: ROLE_LABEL[me.role]
			})
		]
	});
}
/**
* Isi sidebar (dipakai desktop dan overlay mobile): header akun tetap di atas,
* daftar menu di tengah yang bisa di-scroll sendiri, dan tombol "Kembali ke situs" +
* "Keluar" tetap di bawah (tidak ikut ter-scroll, jadi selalu terlihat).
*/
function SidebarPanel({ pathname, role, setupOnly, onNavigate, showBrand }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-full min-h-0 flex-col",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "shrink-0 px-5 pt-5",
				children: [showBrand && /* @__PURE__ */ jsx("div", {
					className: "font-display font-bold text-lg mb-5",
					children: "P3M Admin"
				}), /* @__PURE__ */ jsx(AccountBadge, {})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.25)_transparent]",
				children: /* @__PURE__ */ jsx(NavLinks, {
					pathname,
					onLinkClick: onNavigate,
					role,
					setupOnly
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "shrink-0 flex flex-col gap-2 border-t border-white/10 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]",
				children: [/* @__PURE__ */ jsxs(Link, {
					href: "/",
					onClick: onNavigate,
					className: "flex items-center justify-center gap-2 border border-white/30 px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white hover:text-[var(--color-blackhole)]",
					children: [/* @__PURE__ */ jsx(ArrowLeft, {
						size: 15,
						"aria-hidden": "true"
					}), "Kembali ke situs"]
				}), /* @__PURE__ */ jsx(LogoutButton, {})]
			})
		]
	});
}
function AdminSidebar() {
	const pathname = usePathname();
	const me = useAdminSession();
	const [open, setOpen] = useState(false);
	const closeMenu = () => setOpen(false);
	useEffect(() => {
		if (!open) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const desktop = window.matchMedia("(min-width: 768px)");
		const onKey = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		const onResize = () => {
			if (desktop.matches) setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		desktop.addEventListener("change", onResize);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", onKey);
			desktop.removeEventListener("change", onResize);
		};
	}, [open]);
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsxs("div", {
			className: "md:hidden sticky top-0 z-40 h-[60px] bg-[var(--color-blackhole)] text-white px-4 flex items-center justify-between",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-display font-bold",
				children: "P3M Admin"
			}), /* @__PURE__ */ jsx("button", {
				onClick: () => setOpen(!open),
				"aria-label": open ? "Tutup menu" : "Buka menu",
				"aria-expanded": open,
				"aria-controls": "admin-mobile-menu",
				className: "w-9 h-9 grid place-items-center border border-white/20",
				children: open ? "✕" : "☰"
			})]
		}),
		/* @__PURE__ */ jsx("aside", {
			className: "hidden md:block w-60 shrink-0 self-start sticky top-0 h-dvh bg-[var(--color-blackhole)] text-white",
			children: /* @__PURE__ */ jsx(SidebarPanel, {
				pathname,
				role: me.role,
				setupOnly: Boolean(me.setup),
				onNavigate: closeMenu,
				showBrand: true
			})
		}),
		open && /* @__PURE__ */ jsx("div", {
			id: "admin-mobile-menu",
			className: "md:hidden fixed inset-x-0 top-[60px] z-30 h-[calc(100dvh-60px)] bg-[var(--color-blackhole)] text-white",
			children: /* @__PURE__ */ jsx(SidebarPanel, {
				pathname,
				role: me.role,
				setupOnly: Boolean(me.setup),
				onNavigate: closeMenu,
				showBrand: false
			})
		})
	] });
}
//#endregion
//#region resources/js/components/admin/SessionGuard.tsx
/**
* Menangani sesi yang berakhir SAAT halaman admin masih terbuka (mis. superadmin
* mengakhiri sesi, akun dinonaktifkan, password direset, atau masa sesi habis).
*
* Tanpa ini, setiap pemanggilan API admin akan gagal dengan 401 dan tiap halaman
* menampilkan pesan generik seperti "Gagal memuat data". Di sini semua respons
* 401 berkode UNAUTHORIZED dari /api/admin/* dicegat di satu tempat: pemanggilnya
* ditahan (tidak menampilkan toast error yang menyesatkan) dan pengguna melihat
* dialog yang menjelaskan apa yang terjadi, lalu diarahkan ke halaman login.
*
* Yang TIDAK dicegat: /api/admin/login* (401 di sana berarti kredensial salah,
* dan halaman login tidak memakai komponen ini), /api/admin/logout, dan 401 tanpa
* kode UNAUTHORIZED. Respons selain 401 lewat tanpa diubah.
*/
function isGuardedAdminRequest(input) {
	try {
		const raw = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
		const url = new URL(raw, window.location.origin);
		return url.origin === window.location.origin && url.pathname.startsWith("/api/admin/") && !url.pathname.startsWith("/api/admin/login") && url.pathname !== "/api/admin/logout";
	} catch {
		return false;
	}
}
function SessionGuard() {
	const router = useRouter();
	const [ended, setEnded] = useState(false);
	const [busy, setBusy] = useState(false);
	useEffect(() => {
		const onExpired = () => setEnded(true);
		window.addEventListener("admin-session-expired", onExpired);
		const original = window.fetch;
		const guarded = async (input, init) => {
			let res;
			try {
				res = await original.call(window, input, init);
			} catch (error) {
				if (error.name === "AbortError") throw error;
				return Response.json({ error: "Jaringan gagal. Draft belum dikirim. Silakan coba lagi." }, { status: 503 });
			}
			if (res.status === 401 && isGuardedAdminRequest(input)) {
				if ((await res.clone().json().catch(() => null))?.code === "UNAUTHORIZED") {
					setEnded(true);
					return res;
				}
			}
			return res;
		};
		window.fetch = guarded;
		return () => {
			window.removeEventListener("admin-session-expired", onExpired);
			if (window.fetch === guarded) window.fetch = original;
		};
	}, []);
	async function goToLogin() {
		setBusy(true);
		try {
			await cmsFetch("/api/admin/logout", { method: "POST" });
		} catch {}
		router.replace("/admin/login?reason=session-ended");
		router.refresh();
	}
	if (!ended) return null;
	return /* @__PURE__ */ jsx("div", {
		className: "fixed inset-0 z-[120] grid place-items-center bg-black/60 p-5",
		children: /* @__PURE__ */ jsxs("div", {
			role: "alertdialog",
			"aria-modal": "true",
			"aria-labelledby": "session-ended-title",
			"aria-describedby": "session-ended-desc",
			className: "w-full max-w-[440px] border-t-4 border-[var(--color-cosmic-candy)] bg-white p-6 shadow-xl",
			children: [
				/* @__PURE__ */ jsx("h2", {
					id: "session-ended-title",
					className: "font-display text-lg font-bold text-[var(--color-absolute-zero)] mb-2",
					children: "Sesi Anda telah berakhir"
				}),
				/* @__PURE__ */ jsxs("div", {
					id: "session-ended-desc",
					className: "text-sm text-[var(--color-graphite)]",
					children: [
						/* @__PURE__ */ jsx("p", {
							className: "mb-3",
							children: "Demi keamanan, Anda perlu masuk kembali untuk melanjutkan. Hal ini dapat terjadi karena:"
						}),
						/* @__PURE__ */ jsxs("ul", {
							className: "mb-3 list-disc space-y-1 pl-5 text-[13px]",
							children: [
								/* @__PURE__ */ jsx("li", { children: "sesi Anda diakhiri oleh superadmin atau dari perangkat lain;" }),
								/* @__PURE__ */ jsx("li", { children: "password akun Anda diubah atau direset;" }),
								/* @__PURE__ */ jsx("li", { children: "akun Anda dinonaktifkan atau hak aksesnya diubah;" }),
								/* @__PURE__ */ jsx("li", { children: "masa berlaku sesi telah habis." })
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-[13px]",
							children: "Perubahan yang belum disimpan tidak dapat dipulihkan. Jika Anda tidak merasa melakukan salah satu hal di atas, hubungi superadmin P3M."
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-5 flex justify-end",
					children: /* @__PURE__ */ jsx("button", {
						type: "button",
						autoFocus: true,
						onClick: goToLogin,
						disabled: busy,
						className: "bg-[var(--color-absolute-zero)] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-black disabled:opacity-60",
						children: busy ? "Mengalihkan..." : "Masuk kembali"
					})
				})
			]
		})
	});
}
//#endregion
//#region resources/js/Layouts/AdminLayout.tsx
function AdminLayout({ title, children }) {
	const { auth, flash } = usePage().props;
	if (!auth.user) return null;
	return /* @__PURE__ */ jsx(ToastProvider, { children: /* @__PURE__ */ jsxs(AdminSessionProvider, {
		value: {
			...auth.user,
			setup: auth.user.mustChangePassword ? "password" : null
		},
		children: [
			/* @__PURE__ */ jsx(Head, {
				title: title ?? "P3M Admin",
				children: /* @__PURE__ */ jsx("meta", {
					name: "robots",
					content: "noindex,nofollow"
				})
			}),
			/* @__PURE__ */ jsx(SessionGuard, {}),
			/* @__PURE__ */ jsxs("div", {
				className: "min-h-screen md:flex bg-[var(--color-whisper-white)]",
				children: [/* @__PURE__ */ jsx(AdminSidebar, {}), /* @__PURE__ */ jsxs("main", {
					className: "flex-1 min-w-0 p-5 md:p-8 max-w-[1100px] w-full mx-auto md:mx-0",
					children: [
						title && /* @__PURE__ */ jsx("h1", {
							className: "font-display text-2xl font-bold text-[var(--color-absolute-zero)] mb-6",
							children: title
						}),
						flash.success && /* @__PURE__ */ jsx("div", {
							role: "status",
							className: "bg-white border-l-4 border-[var(--color-cosmic-candy)] p-4 mb-5 text-sm",
							children: flash.success
						}),
						children
					]
				})]
			})
		]
	}) });
}
//#endregion
export { AdminLayout as t };

//# sourceMappingURL=AdminLayout-nMtRgeG_.js.map