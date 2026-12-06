var e = Object.create,
  t = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  r = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  a = Object.prototype.hasOwnProperty,
  o = (e, t) => () => (
    t || (e((t = { exports: {} }).exports, t), (e = null)),
    t.exports
  ),
  s = (e, i, o, s) => {
    if ((i && typeof i == `object`) || typeof i == `function`)
      for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
        ((d = c[l]),
          !a.call(e, d) &&
            d !== o &&
            t(e, d, {
              get: ((e) => i[e]).bind(null, d),
              enumerable: !(s = n(i, d)) || s.enumerable,
            }));
    return e;
  },
  c = (n, r, o) => (
    (o = n == null ? {} : e(i(n))),
    s(
      r || !n || !n.__esModule || !a.call(n, `default`)
        ? t(o, `default`, { value: n, enumerable: !0 })
        : o,
      n,
    )
  ),
  l = o((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.consumer`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.forward_ref`),
      l = Symbol.for(`react.suspense`),
      u = Symbol.for(`react.memo`),
      d = Symbol.for(`react.lazy`),
      f = Symbol.for(`react.activity`),
      p = Symbol.iterator;
    function m(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (p && e[p]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var h = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      g = Object.assign,
      _ = {};
    function v(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = _),
        (this.updater = n || h));
    }
    ((v.prototype.isReactComponent = {}),
      (v.prototype.setState = function (e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
          throw Error(
            `takes an object of state variables to update or a function which returns an object of state variables.`,
          );
        this.updater.enqueueSetState(this, e, t, `setState`);
      }),
      (v.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
      }));
    function y() {}
    y.prototype = v.prototype;
    function b(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = _),
        (this.updater = n || h));
    }
    var x = (b.prototype = new y());
    ((x.constructor = b), g(x, v.prototype), (x.isPureReactComponent = !0));
    var S = Array.isArray;
    function C() {}
    var w = { H: null, A: null, T: null, S: null },
      T = Object.prototype.hasOwnProperty;
    function E(e, n, r) {
      var i = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: n,
        ref: i === void 0 ? null : i,
        props: r,
      };
    }
    function D(e, t) {
      return E(e.type, t, e.props);
    }
    function O(e) {
      return typeof e == `object` && !!e && e.$$typeof === t;
    }
    function k(e) {
      var t = { "=": `=0`, ":": `=2` };
      return (
        `$` +
        e.replace(/[=:]/g, function (e) {
          return t[e];
        })
      );
    }
    var A = /\/+/g;
    function j(e, t) {
      return typeof e == `object` && e && e.key != null
        ? k(`` + e.key)
        : t.toString(36);
    }
    function M(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (
            (typeof e.status == `string`
              ? e.then(C, C)
              : ((e.status = `pending`),
                e.then(
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `fulfilled`), (e.value = t));
                  },
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `rejected`), (e.reason = t));
                  },
                )),
            e.status)
          ) {
            case `fulfilled`:
              return e.value;
            case `rejected`:
              throw e.reason;
          }
      }
      throw e;
    }
    function N(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null) c = !0;
      else
        switch (s) {
          case `bigint`:
          case `string`:
          case `number`:
            c = !0;
            break;
          case `object`:
            switch (e.$$typeof) {
              case t:
              case n:
                c = !0;
                break;
              case d:
                return ((c = e._init), N(c(e._payload), r, i, a, o));
            }
        }
      if (c)
        return (
          (o = o(e)),
          (c = a === `` ? `.` + j(e, 0) : a),
          S(o)
            ? ((i = ``),
              c != null && (i = c.replace(A, `$&/`) + `/`),
              N(o, r, i, ``, function (e) {
                return e;
              }))
            : o != null &&
              (O(o) &&
                (o = D(
                  o,
                  i +
                    (o.key == null || (e && e.key === o.key)
                      ? ``
                      : (`` + o.key).replace(A, `$&/`) + `/`) +
                    c,
                )),
              r.push(o)),
          1
        );
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (S(e))
        for (var u = 0; u < e.length; u++)
          ((a = e[u]), (s = l + j(a, u)), (c += N(a, r, i, s, o)));
      else if (((u = m(e)), typeof u == `function`))
        for (e = u.call(e), u = 0; !(a = e.next()).done; )
          ((a = a.value), (s = l + j(a, u++)), (c += N(a, r, i, s, o)));
      else if (s === `object`) {
        if (typeof e.then == `function`) return N(M(e), r, i, a, o);
        throw (
          (r = String(e)),
          Error(
            `Objects are not valid as a React child (found: ` +
              (r === `[object Object]`
                ? `object with keys {` + Object.keys(e).join(`, `) + `}`
                : r) +
              `). If you meant to render a collection of children, use an array instead.`,
          )
        );
      }
      return c;
    }
    function P(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        N(e, r, ``, ``, function (e) {
          return t.call(n, e, i++);
        }),
        r
      );
    }
    function F(e) {
      if (e._status === -1) {
        var t = e._result;
        ((t = t()),
          t.then(
            function (t) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 1), (e._result = t));
            },
            function (t) {
              (e._status === 0 || e._status === -1) &&
                ((e._status = 2), (e._result = t));
            },
          ),
          e._status === -1 && ((e._status = 0), (e._result = t)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var I =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
            },
      L = {
        map: P,
        forEach: function (e, t, n) {
          P(
            e,
            function () {
              t.apply(this, arguments);
            },
            n,
          );
        },
        count: function (e) {
          var t = 0;
          return (
            P(e, function () {
              t++;
            }),
            t
          );
        },
        toArray: function (e) {
          return (
            P(e, function (e) {
              return e;
            }) || []
          );
        },
        only: function (e) {
          if (!O(e))
            throw Error(
              `React.Children.only expected to receive a single React element child.`,
            );
          return e;
        },
      };
    ((e.Activity = f),
      (e.Children = L),
      (e.Component = v),
      (e.Fragment = r),
      (e.Profiler = a),
      (e.PureComponent = b),
      (e.StrictMode = i),
      (e.Suspense = l),
      (e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w),
      (e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return w.H.useMemoCache(e);
        },
      }),
      (e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }),
      (e.cacheSignal = function () {
        return null;
      }),
      (e.cloneElement = function (e, t, n) {
        if (e == null)
          throw Error(
            `The argument must be a React element, but you passed ` + e + `.`,
          );
        var r = g({}, e.props),
          i = e.key;
        if (t != null)
          for (a in (t.key !== void 0 && (i = `` + t.key), t))
            !T.call(t, a) ||
              a === `key` ||
              a === `__self` ||
              a === `__source` ||
              (a === `ref` && t.ref === void 0) ||
              (r[a] = t[a]);
        var a = arguments.length - 2;
        if (a === 1) r.children = n;
        else if (1 < a) {
          for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
          r.children = o;
        }
        return E(e.type, i, r);
      }),
      (e.createContext = function (e) {
        return (
          (e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (e.Provider = e),
          (e.Consumer = { $$typeof: o, _context: e }),
          e
        );
      }),
      (e.createElement = function (e, t, n) {
        var r,
          i = {},
          a = null;
        if (t != null)
          for (r in (t.key !== void 0 && (a = `` + t.key), t))
            T.call(t, r) &&
              r !== `key` &&
              r !== `__self` &&
              r !== `__source` &&
              (i[r] = t[r]);
        var o = arguments.length - 2;
        if (o === 1) i.children = n;
        else if (1 < o) {
          for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
          i.children = s;
        }
        if (e && e.defaultProps)
          for (r in ((o = e.defaultProps), o)) i[r] === void 0 && (i[r] = o[r]);
        return E(e, a, i);
      }),
      (e.createRef = function () {
        return { current: null };
      }),
      (e.forwardRef = function (e) {
        return { $$typeof: c, render: e };
      }),
      (e.isValidElement = O),
      (e.lazy = function (e) {
        return { $$typeof: d, _payload: { _status: -1, _result: e }, _init: F };
      }),
      (e.memo = function (e, t) {
        return { $$typeof: u, type: e, compare: t === void 0 ? null : t };
      }),
      (e.startTransition = function (e) {
        var t = w.T,
          n = {};
        w.T = n;
        try {
          var r = e(),
            i = w.S;
          (i !== null && i(n, r),
            typeof r == `object` &&
              r &&
              typeof r.then == `function` &&
              r.then(C, I));
        } catch (e) {
          I(e);
        } finally {
          (t !== null && n.types !== null && (t.types = n.types), (w.T = t));
        }
      }),
      (e.unstable_useCacheRefresh = function () {
        return w.H.useCacheRefresh();
      }),
      (e.use = function (e) {
        return w.H.use(e);
      }),
      (e.useActionState = function (e, t, n) {
        return w.H.useActionState(e, t, n);
      }),
      (e.useCallback = function (e, t) {
        return w.H.useCallback(e, t);
      }),
      (e.useContext = function (e) {
        return w.H.useContext(e);
      }),
      (e.useDebugValue = function () {}),
      (e.useDeferredValue = function (e, t) {
        return w.H.useDeferredValue(e, t);
      }),
      (e.useEffect = function (e, t) {
        return w.H.useEffect(e, t);
      }),
      (e.useEffectEvent = function (e) {
        return w.H.useEffectEvent(e);
      }),
      (e.useId = function () {
        return w.H.useId();
      }),
      (e.useImperativeHandle = function (e, t, n) {
        return w.H.useImperativeHandle(e, t, n);
      }),
      (e.useInsertionEffect = function (e, t) {
        return w.H.useInsertionEffect(e, t);
      }),
      (e.useLayoutEffect = function (e, t) {
        return w.H.useLayoutEffect(e, t);
      }),
      (e.useMemo = function (e, t) {
        return w.H.useMemo(e, t);
      }),
      (e.useOptimistic = function (e, t) {
        return w.H.useOptimistic(e, t);
      }),
      (e.useReducer = function (e, t, n) {
        return w.H.useReducer(e, t, n);
      }),
      (e.useRef = function (e) {
        return w.H.useRef(e);
      }),
      (e.useState = function (e) {
        return w.H.useState(e);
      }),
      (e.useSyncExternalStore = function (e, t, n) {
        return w.H.useSyncExternalStore(e, t, n);
      }),
      (e.useTransition = function () {
        return w.H.useTransition();
      }),
      (e.version = `19.2.8`));
  }),
  u = o((e, t) => {
    t.exports = l();
  }),
  d = o((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
      var i = null;
      if (
        (r !== void 0 && (i = `` + r),
        n.key !== void 0 && (i = `` + n.key),
        `key` in n)
      )
        for (var a in ((r = {}), n)) a !== `key` && (r[a] = n[a]);
      else r = n;
      return (
        (n = r.ref),
        { $$typeof: t, type: e, key: i, ref: n === void 0 ? null : n, props: r }
      );
    }
    ((e.Fragment = n), (e.jsx = r), (e.jsxs = r));
  }),
  f = o((e, t) => {
    t.exports = d();
  }),
  p = c(u(), 1),
  m = `au-lang`,
  h = (() => {
    try {
      let e = localStorage.getItem(m);
      if (e === `en` || e === `id`) return e;
    } catch {}
    return typeof navigator < `u` &&
      /^id\b|^in\b/i.test(navigator.language || ``)
      ? `id`
      : `en`;
  })(),
  g = {
    "Same as other chats": `Sama dengan chat lain`,
    More: `Tambah`,
    Less: `Kurangi`,
    "Use device time": `Pakai jam perangkat`,
    "Keep ticking": `Tetap berjalan`,
    Time: `Waktu`,
    "Sets the time in the status bar and on new messages. Keep ticking moves it forward from the time you set, so you can write at any hour and the chat still happens at the time you chose.": `Mengatur jam di bilah status dan di pesan baru. Tetap berjalan membuat jamnya terus maju dari waktu yang kamu atur, jadi kamu bisa menulis kapan saja dan chatnya tetap terjadi di jam yang kamu pilih.`,
    "device time": `jam perangkat`,
    paused: `berhenti`,
    ticking: `berjalan`,
    "story clock": `jam cerita`,
    Settings: `Pengaturan`,
    "â€¹ Settings": `â€¹ Pengaturan`,
    Done: `Selesai`,
    You: `Kamu`,
    App: `Aplikasi`,
    "Change photo": `Ganti foto`,
    "Add your photo": `Tambah fotomu`,
    Remove: `Hapus`,
    "Dark mode": `Mode gelap`,
    Font: `Font`,
    "Your own font": `Font milikmu`,
    "Use a font from this device": `Pakai font dari perangkat ini`,
    "Include my Plus key (only for backups you keep for yourself)": `Sertakan kunci Plus-ku (hanya untuk cadangan yang kamu simpan sendiri)`,
    "Back to Auther": `Kembali ke Auther`,
    "Auther is run by asthecoldbites.": `Auther dikelola oleh asthecoldbites.`,
    "Contact us at": `Hubungi kami di`,
    Pages: `Halaman`,
    "By buying, you agree to the": `Dengan membeli, kamu menyetujui`,
    "and the": `dan`,
    "Payment is handled by Midtrans. The key works in this browser; save your order ID to use Plus on another device.": `Pembayaran ditangani oleh Midtrans. Kuncinya berlaku di browser ini; simpan ID pesananmu untuk memakai Plus di perangkat lain.`,
    "Duplicate chat": `Duplikat chat`,
    "Move to another project": `Pindahkan ke proyek lain`,
    "Move {name} to": `Pindahkan {name} ke`,
    "Its members come along, so the group still works there.": `Anggotanya ikut pindah, jadi grupnya tetap berfungsi di sana.`,
    "To move it, first make another project with the + next to the lists.": `Untuk memindahkannya, buat dulu proyek lain dengan tombol + di samping daftar.`,
    "{name} (copy)": `{name} (salinan)`,
    "Duplicated {name}": `{name} sudah diduplikat`,
    "Moved {name} to {project}": `{name} dipindahkan ke {project}`,
    "Couldnâ€™t move the chat. {msg}": `Chat tidak bisa dipindahkan. {msg}`,
    "Last backup {n} days ago": `Backup terakhir {n} hari lalu`,
    "No backup of your chats yet": `Belum ada backup chat kamu`,
    "Back up": `Backup`,
    "Save backup": `Simpan backup`,
    "To keep your chats safe, tap": `Biar chat kamu aman, ketuk`,
    "It starts empty, so bring a backup.": `Aplikasinya mulai kosong, jadi bawa backup.`,
    "Install Auther so your chats stay safe": `Pasang Auther biar chat kamu aman`,
    "Text size": `Ukuran teks`,
    Standard: `Standar`,
    "Messages in your chats will look like this.": `Pesan di chat kamu akan terlihat seperti ini.`,
    "For every chat in this project.": `Untuk semua chat di proyek ini.`,
    "Back to standard": `Kembali ke standar`,
    "Status bar": `Bilah status`,
    "Wi-Fi bars": `Bar Wi-Fi`,
    Network: `Jaringan`,
    "Battery percentage": `Persentase baterai`,
    Full: `Penuh`,
    Signal: `Sinyal`,
    Battery: `Baterai`,
    "Battery %": `Baterai %`,
    Normal: `Normal`,
    "Low Power": `Mode Daya Rendah`,
    Charging: `Mengisi daya`,
    "This chat keeps its own battery level ({n}%). Change it in Chat settings.": `Chat ini punya level baterai sendiri ({n}%). Ubah di pengaturan Chat.`,
    Projects: `Proyek`,
    "Back to chats": `Kembali ke chat`,
    "Your photo in this project": `Foto kamu di proyek ini`,
    "Keep each story apart": `Pisahkan tiap cerita`,
    "{name} Â· {n} projects": `{name} Â· {n} proyek`,
    Backup: `Cadangan`,
    "Save or restore this project": `Simpan atau pulihkan proyek ini`,
    Plan: `Paket`,
    "Coming soon": `Segera hadir`,
    On: `Aktif`,
    "See what it adds": `Lihat isinya`,
    About: `Tentang`,
    "Terms of Use": `Ketentuan Penggunaan`,
    "Privacy Policy": `Kebijakan Privasi`,
    "Check a picture": `Cek gambar`,
    "Was it made with Auther?": `Dibuat dengan Auther?`,
    "Not affiliated with or endorsed by WhatsApp, Meta or X.": `Tidak berafiliasi dengan atau didukung oleh WhatsApp, Meta, maupun X.`,
    "Last updated {d}.": `Terakhir diperbarui {d}.`,
    Language: `Bahasa`,
    "Report a problem": `Laporkan masalah`,
    "Tell us what went wrong": `Ceritakan apa yang salah`,
    "Open now": `Sedang dibuka`,
    "Last opened {w}": `Terakhir dibuka {w}`,
    today: `hari ini`,
    yesterday: `kemarin`,
    "{n} days ago": `{n} hari lalu`,
    Open: `Buka`,
    Rename: `Ganti nama`,
    Delete: `Hapus`,
    "Tap again to delete": `Ketuk lagi untuk menghapus`,
    Save: `Simpan`,
    "Deleting a project can't be undone.": `Proyek yang dihapus tidak bisa dikembalikan.`,
    "Story {n}": `Cerita {n}`,
    "New project": `Proyek baru`,
    "Loadingâ€¦": `Memuatâ€¦`,
    "My story": `Ceritaku`,
    "Clear {name}?": `Kosongkan {name}?`,
    Clear: `Kosongkan`,
    "Its chats, people, stories and posts are deleted from this device. This can't be undone.": `Chat, orang, status, dan postingannya dihapus dari perangkat ini. Ini tidak bisa dibatalkan.`,
    "Paid plans are on the way. Everything you can do in Auther today stays free.": `Paket berbayar akan segera hadir. Semua yang bisa kamu lakukan di Auther sekarang tetap gratis.`,
    "Prices and what's included will be shown here before anything can be bought.": `Harga dan isinya akan ditampilkan di sini sebelum bisa dibeli.`,
    "Auther Plus is on": `Auther Plus aktif`,
    "Key {id} Â· until {d}": `Kunci {id} Â· sampai {d}`,
    "Key {id} Â· no end date": `Kunci {id} Â· tanpa batas waktu`,
    "Copy my key": `Salin kunciku`,
    Copied: `Tersalin`,
    "Remove key from this device": `Hapus kunci dari perangkat ini`,
    "The free version holds {n} messages. Plus has no limit.": `Versi gratis menampung {n} pesan. Plus tanpa batas.`,
    "The free version has room for {n} people. Plus has no limit.": `Versi gratis muat untuk {n} orang. Plus tanpa batas.`,
    "The free version has room for {n} group. Plus has no limit.": `Versi gratis muat untuk {n} grup. Plus tanpa batas.`,
    "The free version holds {n} posts. Plus has no limit.": `Versi gratis menampung {n} postingan. Plus tanpa batas.`,
    "With Plus, link previews fill themselves in.": `Dengan Plus, pratinjau tautan terisi sendiri.`,
    "With Plus, each AU gets its own project.": `Dengan Plus, tiap AU punya proyeknya sendiri.`,
    "Your key ({id}) ended on {d}.": `Kuncimu ({id}) berakhir pada {d}.`,
    "The key saved on this device isn't valid any more.": `Kunci yang tersimpan di perangkat ini sudah tidak berlaku.`,
    "pay once, keep it": `bayar sekali, milikmu selamanya`,
    "No limits": `Tanpa batas`,
    "As many messages, people, groups and posts as your story needs": `Pesan, orang, grup, dan postingan sebanyak yang ceritamu butuhkan`,
    "Keep each AU apart and switch between them": `Pisahkan tiap AU dan pindah dengan mudah`,
    "Automatic link previews": `Pratinjau tautan otomatis`,
    "Paste a link and the preview fills itself in": `Tempel tautan dan pratinjaunya terisi sendiri`,
    "Every new app included": `Semua aplikasi baru termasuk`,
    "Payments open soon": `Pembayaran segera dibuka`,
    "Free version on this device": `Versi gratis di perangkat ini`,
    messages: `pesan`,
    people: `orang`,
    "group chats": `grup`,
    "X posts": `postingan X`,
    projects: `proyek`,
    "Have a licence key?": `Punya kunci lisensi?`,
    Activate: `Aktifkan`,
    "Checkingâ€¦": `Memeriksaâ€¦`,
    "Lost your key?": `Kunci hilang?`,
    "Enter the order ID from your payment receipt and the email you paid with.": `Masukkan ID pesanan dari bukti pembayaranmu dan email yang kamu pakai untuk membayar.`,
    "Order ID": `ID pesanan`,
    Email: `Email`,
    "Find my key": `Cari kunciku`,
    "Lookingâ€¦": `Mencariâ€¦`,
    "Auther Plus is on for this device.": `Auther Plus aktif di perangkat ini.`,
    "Found it. Tap Activate, then save your key somewhere safe.": `Ketemu. Ketuk Aktifkan, lalu simpan kuncimu di tempat aman.`,
    "Couldn't reach Auther. Check your connection and try again.": `Tidak bisa terhubung ke Auther. Periksa koneksimu lalu coba lagi.`,
    "Couldn't find that purchase.": `Pembelian itu tidak ditemukan.`,
    "That doesn't look like an Auther licence key. It starts with AU1.": `Itu tidak terlihat seperti kunci lisensi Auther. Kuncinya diawali AU1.`,
    "This key isn't valid. Check that you copied all of it.": `Kunci ini tidak berlaku. Pastikan kamu menyalin semuanya.`,
    "Keys can only be checked on the https site (this page has no secure connection).": `Kunci hanya bisa diperiksa di situs https (halaman ini tidak memakai koneksi aman).`,
    "This key was cancelled (the purchase was refunded).": `Kunci ini dibatalkan (pembeliannya sudah dikembalikan).`,
    "This key is already in use on 2 devices. Remove it from one of them in Settings â†’ Auther Plus, or contact us and we can move it.": `Kunci ini sudah dipakai di 2 perangkat. Hapus dari salah satunya di Pengaturan â†’ Auther Plus, atau hubungi kami agar kami pindahkan.`,
    "This key was removed from devices too many times this month. Contact us and we can move it.": `Kunci ini sudah terlalu sering dihapus dari perangkat bulan ini. Hubungi kami agar kami pindahkan.`,
    "Removingâ€¦": `Menghapusâ€¦`,
    "This key was moved off this device. Contact us if that was a mistake.": `Kunci ini sudah dipindahkan dari perangkat ini. Hubungi kami jika itu keliru.`,
    "Too many tries. Wait a few minutes and try again.": `Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.`,
    "We couldn't find a purchase with that order ID and email.": `Kami tidak menemukan pembelian dengan ID pesanan dan email itu.`,
    "This key couldn't be activated. Try again later.": `Kunci ini tidak bisa diaktifkan. Coba lagi nanti.`,
    "On for this device": `Aktif di perangkat ini`,
    Key: `Kunci`,
    "Valid until": `Berlaku sampai`,
    "No end date": `Tanpa batas waktu`,
    Messages: `Pesan`,
    People: `Orang`,
    "Group chats": `Grup`,
    "Copy key": `Salin kunci`,
    "Tap again to remove": `Ketuk lagi untuk menghapus`,
    "Remove from this device": `Hapus dari perangkat ini`,
    "{price}, paid once": `{price}, bayar sekali`,
    "{a} of {b}": `{a} dari {b}`,
    "Licence key": `Kunci lisensi`,
    "Email you paid with": `Email yang dipakai membayar`,
    "Messages, people, groups and posts": `Pesan, orang, grup, dan postingan`,
    "Up to 20 AUs, switched from the chat list": `Hingga 20 AU, berpindah langsung dari daftar chat`,
    "Buy for {price}": `Beli seharga {price}`,
    "Opening paymentâ€¦": `Membuka pembayaranâ€¦`,
    "Screenshot this page or copy your key. If you lose it, your order ID {id} gets it back through â€œLost your key?â€.": `Screenshot halaman ini atau salin kuncimu. Kalau hilang, ID pesananmu {id} bisa mengembalikannya lewat â€œKunci hilang?â€.`,
    "Keep your order ID or key somewhere safe. Either one brings Plus back on another device or after this browser is cleared.": `Simpan ID pesanan atau kuncimu di tempat aman. Salah satunya bisa mengaktifkan Plus lagi di perangkat lain atau setelah data browser ini terhapus.`,
    "We couldn't find a purchase with that order ID.": `Kami tidak menemukan pembelian dengan ID pesanan itu.`,
    "Waiting for your paymentâ€¦": `Menunggu pembayaranmuâ€¦`,
    "Order {id}": `Pesanan {id}`,
    "Plus turns on here as soon as the payment arrives.": `Plus aktif di sini begitu pembayaran masuk.`,
    "Check now": `Cek sekarang`,
    "Thanks! Auther Plus is on for this device.": `Terima kasih! Auther Plus sudah aktif di perangkat ini.`,
    "Payments aren't open yet.": `Pembayaran belum dibuka.`,
    "Payment couldn't be started. Try again in a moment.": `Pembayaran tidak bisa dimulai. Coba lagi sebentar lagi.`,
    "That payment expired before it was paid. You can start a new one.": `Pembayaran itu kedaluwarsa sebelum dibayar. Kamu bisa memulai yang baru.`,
    "Send on X": `Kirim lewat X`,
    "Copied. Paste it in a message to @{who} on X.": `Tersalin. Tempel di pesan ke @{who} di X.`,
    "Interface adapted from the Figma Community file â€œWhatsApp Screens 2025 â€“ UI for iOSâ€, licensed": `Tampilan diadaptasi dari file Figma Community â€œWhatsApp Screens 2025 â€“ UI for iOSâ€, berlisensi`,
    "Refund Policy": `Kebijakan Pengembalian Dana`,
    "Credits and notices": `Kredit dan pemberitahuan`,
    "Design credit, trademarks, fonts": `Kredit desain, merek dagang, font`,
    "Step {n} of {t}": `Langkah {n} dari {t}`,
    Next: `Lanjut`,
    Back: `Kembali`,
    Accept: `Setuju`,
    Start: `Mulai`,
    "Save image": `Simpan gambar`,
    "Build chats, stories and posts for your AUs and chatfics, then save them as pictures.": `Buat chat, story, dan postingan untuk AU dan chatfic-mu, lalu simpan sebagai gambar.`,
    "The + button": `Tombol +`,
    "switches whoâ€™s sending. Double-tap it for photos, stickers and more.": `mengganti siapa yang mengirim. Ketuk dua kali untuk foto, stiker, dan lainnya.`,
    "turns the chat into a picture.": `mengubah chat menjadi gambar.`,
    "in Settings saves everything to a file.": `di Pengaturan menyimpan semuanya ke sebuah file.`,
    "On Android or Windows?": `Pakai Android atau Windows?`,
    "For pictures that look like an iPhoneâ€™s, install Appleâ€™s SF Pro font and add it in Settings â†’ Font.": `Agar gambar mirip tampilan iPhone, pasang font SF Pro dari Apple lalu tambahkan di Pengaturan â†’ Font.`,
    "Get SF Pro from Apple": `Unduh SF Pro dari Apple`,
    "Terms and privacy": `Ketentuan dan privasi`,
    "Weâ€™ve updated our terms": `Ketentuan kami diperbarui`,
    "Please read and accept them to keep using Auther. Your chats are safe either way.": `Baca dan setujui untuk terus memakai Auther. Chatmu tetap aman.`,
    "No explicit pictures or videos, and nothing sexual involving minors or passed off as real. Writing for adults is up to you.": `Dilarang gambar atau video eksplisit, dan apa pun yang seksual melibatkan anak di bawah umur atau dibuat seolah sungguhan. Tulisan untuk dewasa terserah kamu.`,
    "Auther is for fiction. Donâ€™t pass its pictures off as real, for example as evidence, or to scam or impersonate anyone.": `Auther untuk fiksi. Jangan tampilkan gambarnya sebagai sesuatu yang asli, misalnya sebagai bukti, atau untuk menipu atau menyamar sebagai seseorang.`,
    "Every saved picture carries an invisible mark showing it was made with Auther.": `Setiap gambar yang disimpan membawa tanda tak terlihat yang menunjukkan bahwa gambar itu dibuat dengan Auther.`,
    "Your chats stay on this device. We only receive what Auther Plus needs to work.": `Chat kamu tetap di perangkat ini. Kami hanya menerima yang dibutuhkan Auther Plus agar berfungsi.`,
    "Iâ€™m 13 or older, and Iâ€™ve read and agree to the Terms of Use, Privacy Policy and Refund Policy. If Iâ€™m under 18, I have a parentâ€™s or guardianâ€™s permission.": `Aku berusia 13 tahun atau lebih, dan sudah membaca serta menyetujui Ketentuan Penggunaan, Kebijakan Privasi, dan Kebijakan Pengembalian Dana. Jika usiaku di bawah 18 tahun, aku punya izin orang tua atau wali.`,
    "Good to know": `Perlu diketahui`,
    "The free version": `Versi gratis`,
    "holds {m} messages, {c} people, {g} group chat, {p} X posts and {j} project.": `menampung {m} pesan, {c} orang, {g} grup, {p} postingan X, dan {j} proyek.`,
    "Auther Plus is {price}, paid once, at {site}.": `Auther Plus seharga {price}, sekali bayar, di {site}.`,
    "Your chats live in this browser.": `Chat kamu tersimpan di browser ini.`,
    "Clearing the browser deletes them, so save a backup now and then.": `Menghapus data browser akan menghapusnya, jadi simpan cadangan sesekali.`,
    "Questions?": `Ada pertanyaan?`,
    Message: `Kirim pesan ke`,
    "on X.": `di X.`,
    Name: `Nama`,
    Create: `Buat`,
    "You can have up to {n} projects.": `Maksimal {n} proyek.`,
    "e.g. Coffee shop AU": `mis. AU kedai kopi`,
    "Link previews": `Pratinjau tautan`,
    "Filled in automatically": `Terisi otomatis`,
    "New apps": `Aplikasi baru`,
    "iMessage and Instagram, when they arrive": `iMessage dan Instagram, saat sudah tersedia`,
    "See Auther Plus": `Lihat Auther Plus`,
    "Free version": `Versi gratis`,
    "See Auther Plus Â· {price}": `Lihat Auther Plus Â· {price}`,
    "Not now": `Nanti saja`,
    "You've used all {n} free messages": `Kamu sudah memakai {n} pesan gratis`,
    "The free version holds {n} messages across all your chats (date pills and info lines don't count). To keep writing for free, clear a chat you've already saved as pictures. Plus has no limit.": `Versi gratis menampung {n} pesan di semua chatmu (label tanggal dan info tidak dihitung). Untuk lanjut menulis gratis, hapus chat yang sudah kamu simpan sebagai gambar. Plus tanpa batas.`,
    "The free version has room for {n} people": `Versi gratis muat untuk {n} orang`,
    "Delete a chat you no longer need to make room, or get Plus for as many people as your story has.": `Hapus chat yang sudah tidak kamu perlukan, atau ambil Plus untuk orang sebanyak yang ada di ceritamu.`,
    "The free version has room for {n} group": `Versi gratis muat untuk {n} grup`,
    "Delete the group chat to make a new one, or get Plus for as many groups as you like.": `Hapus grup itu untuk membuat yang baru, atau ambil Plus untuk grup sebanyak yang kamu mau.`,
    "You've used all {n} free posts": `Kamu sudah memakai {n} postingan gratis`,
    "The free version holds {n} posts. Replies don't count. Delete posts you've already saved as pictures to keep going for free, or get Plus for no limit.": `Versi gratis menampung {n} postingan. Balasan tidak dihitung. Hapus postingan yang sudah kamu simpan sebagai gambar untuk lanjut gratis, atau ambil Plus tanpa batas.`,
    "Projects come with Plus": `Proyek tersedia di Plus`,
    "The free version keeps one story at a time. Save a backup of this one before starting fresh, or get Plus to keep every AU in its own project.": `Versi gratis menyimpan satu cerita dalam satu waktu. Cadangkan yang ini sebelum mulai dari awal, atau ambil Plus agar tiap AU punya proyeknya sendiri.`,
    "Picture sets": `Set gambar`,
    "Collect several pictures and save them with one tap": `Kumpulkan beberapa gambar lalu simpan semuanya sekali ketuk`,
    "Picture sets come with Plus": `Set gambar tersedia di Plus`,
    "Collect pictures here one by one, then save them all with one tap, straight to Photos or into a post. The free version saves one picture at a time.": `Kumpulkan gambar di sini satu per satu, lalu simpan semuanya sekali ketuk, langsung ke Foto atau ke dalam postingan. Versi gratis menyimpan satu gambar setiap kali.`,
    "Add to set": `Tambah ke set`,
    "Addingâ€¦": `Menambahkanâ€¦`,
    "Set is full": `Set penuh`,
    "Set Â· {n} of {max}": `Set Â· {n} dari {max}`,
    "Picture {n}": `Gambar {n}`,
    "Move earlier": `Pindah ke depan`,
    "Move later": `Pindah ke belakang`,
    "Tap again to clear": `Ketuk lagi untuk mengosongkan`,
    "Share all {n}": `Bagikan semua ({n})`,
    "Save all {n}": `Simpan semua ({n})`,
    "Automatic link previews come with Plus": `Pratinjau tautan otomatis tersedia di Plus`,
    "You can still fill in the title, description, website and picture yourself, just below.": `Kamu tetap bisa mengisi judul, deskripsi, situs, dan gambarnya sendiri di bawah.`,
    "of {n} free messages": `dari {n} pesan gratis`,
    "of {n} free posts": `dari {n} postingan gratis`,
    "Make chats for your stories": `Buat chat untuk ceritamu`,
    "Build realistic chats, stories and posts for your AUs and chatfics, then save them as pictures.": `Susun chat, status, dan postingan untuk AU dan chatfic-mu, lalu simpan sebagai gambar.`,
    "Everything stays on this device.": `Semuanya tetap di perangkat ini.`,
    "No account, nothing uploaded. Save a backup now and then.": `Tanpa akun, tidak ada yang diunggah. Sesekali simpan cadangan.`,
    "Tap anything": `Ketuk apa saja`,
    "to edit it, like bubbles, names, the time or the battery.": `untuk mengubahnya, seperti gelembung chat, nama, jam, atau baterai.`,
    "Saved pictures carry an invisible mark": `Gambar yang disimpan membawa tanda tak terlihat`,
    "showing they were made with Auther.": `yang menunjukkan gambar itu dibuat dengan Auther.`,
    Share: `Bagikan`,
    "Add to Home Screen": `Tambah ke Layar Utama`,
    "Add to Home screen": `Tambahkan ke layar utama`,
    "Add Auther to your Home Screen": `Tambahkan Auther ke Layar Utama`,
    "Browsers can clear a websiteâ€™s data. On the Home Screen, your chats are kept and Auther opens full screen.": `Browser bisa menghapus data situs. Dari Layar Utama, chatmu tetap tersimpan dan Auther terbuka layar penuh.`,
    "Tap {a}. If you donâ€™t see it, tap {b} first.": `Ketuk {a}. Kalau tidak ada, ketuk {b} dulu.`,
    "Tap {a}.": `Ketuk {a}.`,
    "Open the browser menu {a}.": `Buka menu browser {a}.`,
    "Tap {a} or {b}.": `Ketuk {a} atau {b}.`,
    "Install app": `Instal aplikasi`,
    "The payment didn't go through. You can try again.": `Pembayaran tidak berhasil. Kamu bisa mencoba lagi.`,
    "Auther couldn't confirm your key ({id}) for a while, so Plus is paused. Connect to the internet and check again.": `Auther belum bisa memastikan kuncimu ({id}) selama beberapa waktu, jadi Plus dijeda. Sambungkan ke internet, lalu periksa lagi.`,
    "Check again": `Periksa lagi`,
    "Open Auther from your Home Screen.": `Buka Auther dari Layar Utama.`,
    Install: `Instal`,
    "Get started": `Mulai`,
    "By using Auther you agree to the": `Dengan memakai Auther, kamu menyetujui`,
    Menu: `Menu`,
    "Story clock": `Jam cerita`,
    "Your chats are only in this browser. Save a backup file to keep them safe or to move them to another browser or device.": `Chatmu hanya ada di browser ini. Simpan file cadangan agar aman, atau untuk memindahkannya ke browser atau perangkat lain.`,
    "This device has": `Perangkat ini berisi`,
    "{n} used": `{n} terpakai`,
    "Preparingâ€¦": `Menyiapkanâ€¦`,
    "Save backup file": `Simpan file cadangan`,
    "Restore from file": `Pulihkan dari file`,
    "Undo the last restore": `Batalkan pemulihan terakhir`,
    "Backup from {d} with {s}.": `Cadangan dari {d} berisi {s}.`,
    "Restoring replaces everything on this device with the backup. If you change your mind, â€œUndo the last restoreâ€ brings back whatâ€™s here now.": `Memulihkan akan mengganti semua yang ada di perangkat ini dengan isi cadangan. Kalau berubah pikiran, â€œBatalkan pemulihan terakhirâ€ mengembalikan yang ada sekarang.`,
    "Replace with backup": `Ganti dengan cadangan`,
    Cancel: `Batal`,
    "Couldn't make the backup file. Try again.": `Tidak bisa membuat file cadangan. Coba lagi.`,
    "{n} chat": `{n} chat`,
    "{n} chats": `{n} chat`,
    "{n} message": `{n} pesan`,
    "{n} messages": `{n} pesan`,
    "{n} Twitter post": `{n} postingan Twitter`,
    "{n} Twitter posts": `{n} postingan Twitter`,
    "{n} story": `{n} status`,
    "{n} stories": `{n} status`,
    "That file isn't a backup (it couldn't be read).": `File itu bukan cadangan (tidak bisa dibaca).`,
    "That file isn't an Auther backup.": `File itu bukan cadangan Auther.`,
    "A new version of Auther is ready": `Versi baru Auther sudah siap`,
    Update: `Perbarui`,
    Later: `Nanti`,
    "Whatâ€™s new": `Yang baru`,
    "A new version is ready": `Versi baru sudah siap`,
    "Auther is showing at the wrong size": `Auther tampil dengan ukuran yang salah`,
    "Close Auther completely, then open it again.": `Tutup Auther sepenuhnya, lalu buka lagi.`,
    "Turn off Desktop site in your browserâ€™s menu. In Safari, tap aA in the address bar, then Request Mobile Website.": `Matikan Situs desktop di menu browser. Di Safari, ketuk aA di bilah alamat, lalu pilih Minta Situs Web Seluler.`,
    "Keep going": `Lanjutkan`,
    "Wallpaper set for this project": `Wallpaper dipakai di proyek ini`,
    "Bubbles set for this project": `Warna gelembung dipakai di proyek ini`,
    Reload: `Muat ulang`,
    Undo: `Urungkan`,
    "Message deleted": `Pesan dihapus`,
    "Pill deleted": `Label dihapus`,
    "Chat deleted": `Chat dihapus`,
    "Group deleted": `Grup dihapus`,
    "Post deleted": `Postingan dihapus`,
    "Story deleted": `Status dihapus`,
    "{name} deleted": `{name} dihapus`,
    "Scroll to choose what's in the picture": `Gulir untuk memilih isi gambar`,
    "Drag or scroll to choose what's in the picture": `Seret atau gulir untuk memilih isi gambar`,
    "invisibly marked": `bertanda tak terlihat`,
    "preparingâ€¦": `menyiapkanâ€¦`,
    "Renderingâ€¦": `Merenderâ€¦`,
    Download: `Unduh`,
    "Tap Share, then Save Image.": `Ketuk Bagikan, lalu Simpan Gambar.`,
    "Press and hold the picture, then save it to Photos.": `Tekan lama gambarnya, lalu simpan ke Foto.`,
    "Press and hold each picture, then save it to Photos.": `Tekan lama setiap gambar, lalu simpan ke Foto.`,
    Close: `Tutup`,
    Saved: `Tersimpan`,
    "Tell us what happened. The app version, your device and browser are added below to help us find the problem. Your chats are never included.": `Ceritakan apa yang terjadi. Versi aplikasi, perangkat, dan browsermu ditambahkan di bawah untuk membantu kami mencari masalahnya. Chatmu tidak pernah ikut terkirim.`,
    "What happened?": `Apa yang terjadi?`,
    "Send by email": `Kirim lewat email`,
    "Copy everything": `Salin semuanya`,
    "Copied. Paste it in a message to us.": `Tersalin. Tempel di pesan ke kami.`,
    "Details that are included": `Detail yang disertakan`,
    "{n} projects": `{n} proyek`,
    "Restored {n} projects from the backup": `{n} proyek dipulihkan dari cadangan`,
    "Restoring replaces every project on this device with the ones in the backup. If you change your mind, â€œUndo the last restoreâ€ brings back whatâ€™s here now.": `Memulihkan akan mengganti semua proyek di perangkat ini dengan proyek dari cadangan. Kalau berubah pikiran, â€œBatalkan pemulihan terakhirâ€ mengembalikan yang ada sekarang.`,
    "This backup has one project. Restoring replaces the project that's open now with it; your other projects stay. If you change your mind, â€œUndo the last restoreâ€ brings back what's here now.": `Cadangan ini berisi satu proyek. Memulihkan akan mengganti proyek yang sedang terbuka dengannya; proyek lainmu tetap ada. Kalau berubah pikiran, â€œBatalkan pemulihan terakhirâ€ mengembalikan yang ada sekarang.`,
    "Tap the menu {a} at the bottom.": `Ketuk menu {a} di bawah.`,
    "Tap {a}, then {b}.": `Ketuk {a}, lalu {b}.`,
    "Add page to": `Tambah halaman ke`,
    "Home screen": `Layar depan`,
    "Add to phone": `Tambahkan ke ponsel`,
    "Add app to Home screen": `Tambahkan aplikasi ke layar utama`,
    "Tap {a} or {b}. If it asks, pick {c}.": `Ketuk {a} atau {b}. Kalau ditanya, pilih {c}.`,
    "Auther is being added to your Home screen. Open it from there next time.": `Auther sedang ditambahkan ke layar utama. Lain kali, buka dari sana.`,
    "Auther is already on your Home screen. Open it from there; your chats are the same in both.": `Auther sudah ada di layar utama. Buka dari sana; chatmu sama di keduanya.`,
    "This is {app}â€™s own browser, which canâ€™t add apps to your Home screen. Open Auther in Chrome to add it.": `Ini browser bawaan {app}, yang tidak bisa menambahkan aplikasi ke layar utama. Buka Auther di Chrome untuk menambahkannya.`,
    "This is an appâ€™s own browser, which canâ€™t add apps to your Home screen. Open Auther in Chrome to add it.": `Ini browser bawaan sebuah aplikasi, yang tidak bisa menambahkan aplikasi ke layar utama. Buka Auther di Chrome untuk menambahkannya.`,
    "If Chrome doesnâ€™t open, tap {a} and pick {b}.": `Kalau Chrome tidak terbuka, ketuk {a} lalu pilih {b}.`,
    "Open in browser": `Buka di browser`,
    "Open in Chrome": `Buka di Chrome`,
    "Checking whether this browser can install Autherâ€¦": `Memeriksa apakah browser ini bisa memasang Autherâ€¦`,
    "Chats made here stay in this appâ€™s browser. Save a backup, then open Auther in Chrome.": `Chat yang dibuat di sini tetap di browser aplikasi ini. Simpan cadangan, lalu buka Auther di Chrome.`,
    "Open Auther in Chrome to add it to your Home screen.": `Buka Auther di Chrome untuk menambahkannya ke layar utama.`,
    "The post and its replies": `Postingan dan balasannya`,
    "Pictures look like an iPhoneâ€™s when they use Appleâ€™s font, SF Pro. This device doesnâ€™t have it, so Auther uses the closest one it has. Add SF Pro once and every picture uses it.": `Gambar terlihat seperti dari iPhone kalau memakai font Apple, SF Pro. Perangkat ini tidak punya font itu, jadi Auther memakai yang paling mirip. Tambahkan SF Pro sekali, dan semua gambar akan memakainya.`,
    "Download SF Pro from {a}. Itâ€™s free.": `Unduh SF Pro dari {a}. Gratis.`,
    "Appleâ€™s font page": `halaman font Apple`,
    "In Auther, open {a} and add the SF Pro Text files.": `Di Auther, buka {a} lalu tambahkan file SF Pro Text.`,
    "Settings â†’ Font": `Pengaturan â†’ Font`,
    "Add a font now": `Tambahkan font sekarang`,
    "Test payment done. No licence key was made.": `Pembayaran uji coba berhasil. Tidak ada kunci lisensi yang dibuat.`,
    "DO NOT BUY THIS! DO NOT BUY THIS! THE BUTTON BELOW IS USED FOR TESTING! ANY PAYMENTS MADE THROUGH HERE WILL NOT GIVE OUT A LICENCE KEY! THIS LEADS TO A SANDBOX!": `JANGAN DIBELI! JANGAN DIBELI! TOMBOL DI BAWAH INI TEST MODE! PEMBAYARAN DI SINI HANYA SANDBOX! PEMBELIAN YANG LEWAT DISINI BELUM BISA NGASIH KUNCI!`,
    "Try the free version first, and use it until youâ€™re sure you like Auther, since refunds only cover purchases that donâ€™t work.": `Coba versi gratis dulu, pakai sampai yakin suka Auther karena pengembalian dana hanya untuk pembelian yang tidak berfungsi.`,
    "Auther Plus is {price}, paid once.": `Auther Plus seharga {price}, sekali bayar.`,
    "Free to use": `Gratis dipakai`,
    "Everything in Auther works in the free version, up to these limits.": `Semua fitur Auther bisa dipakai di versi gratis, sampai batas ini.`,
    "group chat": `chat grup`,
    project: `proyek`,
    "Use it until youâ€™re sure you like Auther.": `Pakai sampai kamu yakin suka Auther.`,
    "removes the limits and adds projects, picture sets and duplicate chats for {price}, paid once. Get it any time in Settings â†’ Auther Plus.": `menghapus batas itu dan menambahkan proyek, set gambar, dan penggandaan chat seharga {price}, sekali bayar. Bisa didapat kapan saja di Pengaturan â†’ Auther Plus.`,
    "This browser canâ€™t open HEIC photos. Send a screenshot of it instead, or set your camera to save JPEG (on iPhone, Settings â†’ Camera â†’ Formats â†’ Most Compatible).": `Browser ini tidak bisa membuka foto HEIC. Kirim tangkapan layarnya saja, atau atur kamera agar menyimpan JPEG (di iPhone, Pengaturan â†’ Kamera â†’ Format â†’ Paling Kompatibel).`,
    "That picture couldnâ€™t be opened. Try another one, or a screenshot of it.": `Gambar itu tidak bisa dibuka. Coba gambar lain, atau tangkapan layarnya.`,
    "This picture is {mb} MB, and Xâ€™s website only takes up to 5 MB. Post it from the X app instead.": `Gambar ini {mb} MB, sedangkan situs web X hanya menerima sampai 5 MB. Posting lewat aplikasi X saja.`,
    "Duplicate chats": `Gandakan chat`,
    "A copy of a chat with everything in it, in one tap": `Salinan chat beserta seluruh isinya, sekali ketuk`,
    "Duplicating chats comes with Plus": `Menggandakan chat ada di Plus`,
    "Plus copies a chat with everything in it, in one tap. In the free version, start a new chat with the same person instead.": `Plus menyalin chat beserta seluruh isinya sekali ketuk. Di versi gratis, mulai chat baru dengan orang yang sama.`,
  };
function _(e, t) {
  let n = h === `id` ? (g[e] ?? e) : e;
  return (t && (n = n.replace(/\{(\w+)\}/g, (e, n) => t[n] ?? e)), n);
}
function v(e, t) {
  return (h === `id` ? (g[e] ?? e) : e).split(/(\{\w+\})/).map((e, n) => {
    let r = e.match(/^\{(\w+)\}$/)?.[1];
    return r && r in t ? (0, p.createElement)(p.Fragment, { key: n }, t[r]) : e;
  });
}
function y(e) {
  try {
    localStorage.setItem(m, e);
  } catch {}
  location.reload();
}
export { f as a, c, v as i, y as n, u as o, _ as r, o as s, h as t };
