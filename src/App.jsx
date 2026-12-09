// src/App.jsx
import React, { useState, useEffect } from "react";
import YKOSDashboard from "./layouts/YKOSDashboard";
import AdminPanel from "./layouts/AdminPanel";
import YalinVeriGirisi from './pages/YalinVeriGirisi';
import OpsCenter from "./layouts/OpsCenter";
import BubbleMatrix from "./mega/BubbleMatrix.jsx";
import AtlasMap from "./mega/AtlasMap";
import Hakkimizda from "./pages/Hakkimizda";
import ReadingPanel from "./components/ReadingPanel";
import TuditamArchive from "./pages/TuditamArchive";
import YKOSModuleFrame from "./pages/YKOSModuleFrame";
import './index.css';

const VIEW_PATHS = {
  dashboard: "/",
  matrix: "/matrix",
  ykosTest: "/ykos/test",
  ykosAnalysis: "/ykos/analiz",
  ykosMatrix: "/ykos/matrix",
  ykosMatrix3d: "/ykos/matrix-3d",
  atlas: "/atlas",
  method: "/method",
  acikveri: "/open-data",
  ops: "/ops",
  login: "/admin-login",
  archive: "/arsiv",
};

function getViewFromLocation() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const readMatch = pathname.match(/^\/read\/(.+)$/);

  if (readMatch) {
    let contentId = readMatch[1];
    try {
      contentId = decodeURIComponent(contentId);
    } catch {
      // Keep the raw route segment if a malformed encoded URL is shared.
    }
    return { view: "detail", contentId };
  }

  const pathToView = Object.entries(VIEW_PATHS).find(([, path]) => path === pathname);
  return { view: pathToView?.[0] || "dashboard", contentId: null };
}

const ADMIN_UID = "DsKyUsPOLwWPS6drbm70n7pI83z1";

function AdminAccess({ onExit }) {
  const [client, setClient] = useState(null);
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let unsubscribe;
    Promise.all([import("firebase/auth"), import("./data/firebase")])
      .then(([sdk, firebase]) => {
        if (!active) return;
        const auth = sdk.getAuth(firebase.default);
        return sdk.setPersistence(auth, sdk.browserSessionPersistence).then(() => {
          if (!active) return;
          setClient({ sdk, auth });
          unsubscribe = sdk.onAuthStateChanged(auth, (account) => {
            setUser(account);
            setReady(true);
          });
        });
      })
      .catch(() => {
        if (active) setError("Yönetici giriş hizmetine ulaşılamadı.");
      });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const login = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { sdk, auth } = client;
      const { user: account } = await sdk.signInWithEmailAndPassword(auth, email.trim(), password);
      if (account.uid !== ADMIN_UID) {
        await sdk.signOut(auth);
        setError("Bu hesap yönetici yetkisine sahip değil.");
      }
    } catch {
      setError("Giriş başarısız. E-posta adresinizi ve parolanızı kontrol edin.");
    } finally {
      setPassword("");
      setBusy(false);
    }
  };

  const logout = async () => {
    setError("");
    try {
      await client.sdk.signOut(client.auth);
      onExit();
    } catch {
      setError("Oturum kapatılamadı. Lütfen tekrar deneyin.");
    }
  };

  return (
    <div>
      <div style={{ padding: "10px 20px" }}>
        <button type="button" onClick={user ? logout : onExit}>⬅ TÜDİTAM’a Dön</button>
      </div>
      {error && <p role="alert">{error}</p>}
      {user?.uid === ADMIN_UID ? (
        <AdminPanel onLogout={logout} />
      ) : (
        <form onSubmit={login} style={{ maxWidth: 360, margin: "40px auto", display: "grid", gap: 12 }}>
          <h1>Yönetici Girişi</h1>
          <label>E-posta <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
          <label>Parola <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
          <button type="submit" disabled={!ready || busy}>Giriş Yap</button>
        </form>
      )}
    </div>
  );
}

export default function App() {
  const [currentLang, setCurrentLang] = useState("TR");
  const [initialRoute] = useState(getViewFromLocation);
  const [activeView, setActiveView] = useState(initialRoute.view);
  const [selectedContentId, setSelectedContentId] = useState(initialRoute.contentId);

  const navigate = (view, contentId = null, { replace = false } = {}) => {
    const routeId = contentId && typeof contentId === "object"
      ? (contentId.id || contentId.hece || contentId.title || contentId.baslik)
      : contentId;
    const path = view === "detail" && routeId != null
      ? `/read/${encodeURIComponent(String(routeId))}`
      : (VIEW_PATHS[view] || "/");
    if (window.location.pathname !== path) {
      window.history[replace ? "replaceState" : "pushState"]({}, "", path);
    }
    setSelectedContentId(contentId);
    setActiveView(view);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handlePopState = () => {
      const route = getViewFromLocation();
      setActiveView(route.view);
      setSelectedContentId(route.contentId);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleNavigateRead = (id) => navigate("detail", id);
  const ykosModuleByView = {
    ykosTest: "test",
    ykosAnalysis: "analysis",
    ykosMatrix: "matrix",
    ykosMatrix3d: "matrix-3d",
  };

  return (
    <div style={{ backgroundColor: "#030712", minHeight: "100vh", color: "#fff" }}>
      {activeView === "dashboard" && (
        <YKOSDashboard
          currentLang={currentLang}
          setCurrentLang={setCurrentLang}
          onVisualize={() => navigate("matrix")}
          onNavigateRead={handleNavigateRead}
          onNavigateLogin={() => navigate("login")}
          onNavigateAtlas={() => navigate("atlas")}
          onNavigateEngine={() => navigate("dashboard")}
          onNavigateFlow={() => navigate("dashboard")}
          onNavigateMethod={() => navigate("method")}
          onNavigateAcikVeri={() => navigate("acikveri")}
          onNavigateOpsCenter={() => navigate("ops")}
          onNavigateArchive={() => navigate("archive")}
        />
      )}

      {ykosModuleByView[activeView] && (
        <YKOSModuleFrame
          module={ykosModuleByView[activeView]}
          onHome={() => navigate("dashboard")}
        />
      )}

      {activeView === "archive" && <TuditamArchive onClose={() => navigate("dashboard")} />}

      {activeView === "detail" && (
        <div>
          <div style={{ padding: "10px 20px" }}>
            <button
              onClick={() => navigate("dashboard")}
              style={{ background: "#ffd700", color: "#000", border: "none", padding: "8px 16px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}
            >
              ⬅ TÜDİTAM’a Dön
            </button>
          </div>
          <ReadingPanel content={selectedContentId} currentLang={currentLang} />
        </div>
      )}

      {activeView === "matrix" && (
        <div>
          <div style={{ padding: "10px 20px" }}>
            <button onClick={() => navigate("dashboard")} style={{ background: "#ffd700", color: "#000", border: "none", padding: "8px 16px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>
              ⬅ TÜDİTAM’a Dön
            </button>
          </div>
          <BubbleMatrix currentLang={currentLang} />
        </div>
      )}

      {activeView === "atlas" && (
        <div>
          <div style={{ padding: "10px 20px" }}>
            <button onClick={() => navigate("dashboard")} style={{ background: "#ffd700", color: "#000", border: "1px solid #ffd700", padding: "8px 16px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>
              ⬅ TÜDİTAM’a Dön
            </button>
          </div>
          <AtlasMap currentLang={currentLang} />
        </div>
      )}

      {activeView === "method" && (
        <div>
          <div style={{ padding: "10px 20px" }}>
            <button onClick={() => navigate("dashboard")} style={{ background: "#ffd700", color: "#000", border: "none", padding: "8px 16px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>
              ⬅ TÜDİTAM’a Dön
            </button>
          </div>
          <Hakkimizda currentLang={currentLang} />
        </div>
      )}

      {activeView === "acikveri" && (
        <div>
          <div style={{ padding: "10px 20px" }}>
            <button onClick={() => navigate("dashboard")} style={{ background: "#ffd700", color: "#000", border: "none", padding: "8px 16px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>
              ⬅ TÜDİTAM’a Dön
            </button>
          </div>
          <YalinVeriGirisi currentLang={currentLang} />
        </div>
      )}

      {activeView === "ops" && (
        <div>
          <div style={{ padding: "10px 20px" }}>
            <button onClick={() => navigate("dashboard")} style={{ background: "#ffd700", color: "#000", border: "none", padding: "8px 16px", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>
              ⬅ TÜDİTAM’a Dön
            </button>
          </div>
          <OpsCenter currentLang={currentLang} />
        </div>
      )}

      {activeView === "login" && (
        <AdminAccess onExit={() => navigate("dashboard", null, { replace: true })} />
      )}
    </div>
  );
}
