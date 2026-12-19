import { useEffect, useState, type FormEvent } from "react";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import { BookOpen, GraduationCap, LogIn, LogOut, Moon, Sun, UserPlus } from "lucide-react";
import { account, getCurrentUser, listPublishedTopics, ID } from "./appwrite";

type User = { $id: string; name?: string; email?: string } | null;

function Layout({ children, user, onLogout }: { children: React.ReactNode; user: User; onLogout: () => void }) {
  const [dark, setDark] = useState(() => localStorage.getItem("netrota-theme") === "dark");
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("netrota-theme", dark ? "dark" : "light");
  }, [dark]);
  return <div className="app-shell">
    <header className="topbar">
      <Link className="brand" to="/"><span className="brand-mark"><GraduationCap size={21}/></span><span>Net<span className="gold">Rota</span></span></Link>
      <nav><NavLink to="/">Ana Sayfa</NavLink><NavLink to="/konular">Konular</NavLink><NavLink to="/hakkinda">Hakkında</NavLink></nav>
      <div className="actions">
        <button className="icon-button" aria-label="Tema değiştir" onClick={() => setDark(v => !v)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
        {user ? <><span className="user-name">{user.name || user.email}</span><button className="outline-button" onClick={onLogout}><LogOut size={16}/> Çıkış</button></> : <><Link className="outline-button" to="/giris"><LogIn size={16}/> Giriş</Link><Link className="primary-button compact" to="/kayit"><UserPlus size={16}/> Kayıt ol</Link></>}
      </div>
    </header>
    <main>{children}</main>
    <footer>© {new Date().getFullYear()} NetRota · Quantum Cosmology <span>GitHub Pages + Appwrite</span></footer>
  </div>;
}

function Home({ user }: { user: User }) {
  return <><section className="hero"><div className="eyebrow">YKS HAZIRLIK PLATFORMU</div><h1>Hedefine giden yol<br/><span>NetRota’dan geçer.</span></h1><p>Konu anlatımları, güvenilir soru bankası ve düzenli çalışma araçları tek yerde.</p><div className="hero-actions"><Link className="primary-button" to="/konular"><BookOpen size={18}/> Konuları keşfet</Link>{!user && <Link className="text-link" to="/kayit">Ücretsiz hesap oluştur →</Link>}</div><div className="hero-note">Ücretsiz · Mobil uyumlu · Öğrenci odaklı</div></section><section className="feature-grid"><article><span>01</span><h3>Konu anlatımları</h3><p>TYT ve AYT konularını adım adım öğren.</p></article><article><span>02</span><h3>Soru bankası</h3><p>Bilgini test et, açıklamalı çözümlerle pekiştir.</p></article><article><span>03</span><h3>Kişisel çalışma</h3><p>İlerlemeni ve tekrarlarını tek panelde takip et.</p></article></section></>;
}

function AuthPage({ mode, onAuthenticated }: { mode: "login" | "register"; onAuthenticated: (u: User) => void }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      if (mode === "register") await account.create({ userId: ID.unique(), email, password, name });
      await account.createEmailPasswordSession({ email, password });
      const user = await getCurrentUser();
      onAuthenticated(user);
      navigate("/");
    } catch (err) { setError(err instanceof Error ? err.message : "İşlem tamamlanamadı."); }
    finally { setBusy(false); }
  }
  return <section className="auth-wrap"><form className="auth-card" onSubmit={submit}><div className="eyebrow">{mode === "login" ? "TEKRAR HOŞ GELDİN" : "ÜCRETSİZ HESAP"}</div><h1>{mode === "login" ? "Giriş yap" : "Aramıza katıl"}</h1><p>{mode === "login" ? "Çalışma yolculuğuna kaldığın yerden devam et." : "Hesabını oluştur ve NetRota’yı kullanmaya başla."}</p>{mode === "register" && <label>Ad soyad<input required minLength={2} maxLength={40} value={name} onChange={e=>setName(e.target.value)} placeholder="Adın Soyadın"/></label>}<label>E-posta<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="ornek@mail.com"/></label><label>Şifre<input required type="password" minLength={8} maxLength={72} value={password} onChange={e=>setPassword(e.target.value)} placeholder="En az 8 karakter"/></label>{error && <div className="error">{error}</div>}<button className="primary-button full" disabled={busy}>{busy ? "İşleniyor…" : mode === "login" ? "Giriş yap" : "Hesap oluştur"}</button><div className="auth-switch">{mode === "login" ? <>Hesabın yok mu? <Link to="/kayit">Kayıt ol</Link></> : <>Zaten hesabın var mı? <Link to="/giris">Giriş yap</Link></>}</div><small>E-posta doğrulaması istenmez. Hesap Appwrite üzerinde oluşturulur.</small></form></section>;
}

function Topics() {
  const [topics, setTopics] = useState<Record<string, unknown>[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => { listPublishedTopics().then(rows => setTopics(rows as Record<string, unknown>[])).catch(e => setError(e instanceof Error ? e.message : "Konular yüklenemedi.")).finally(()=>setLoading(false)); }, []);
  return <section className="content"><div className="eyebrow">ÖĞRENME ALANI</div><h1>Konu arşivi</h1><p>Appwrite veritabanında yayımlanmış konular.</p>{loading ? <p>Konular yükleniyor…</p> : error ? <div className="error">{error}<p>Appwrite projesinde bu GitHub Pages alan adını Web Platform olarak ekleyip topics tablosunun herkese okuma izni olduğunu kontrol edin.</p></div> : topics.length ? <div className="topic-grid">{topics.map((t,i)=><article key={String(t.$id || i)}><span>KONU {String(i+1).padStart(2,"0")}</span><h3>{String(t.title || t.name || "Başlıksız konu")}</h3><p>{String(t.summary || t.description || "Konu içeriği")}</p></article>)}</div> : <div className="empty">Henüz yayımlanmış konu bulunamadı.</div>}</section>;
}

function About() { return <section className="content"><div className="eyebrow">HAKKINDA</div><h1>NetRota</h1><p>NetRota, öğrencilerin YKS hazırlık sürecini sade, erişilebilir ve ücretsiz hale getirmek için geliştirilen bir eğitim platformudur.</p><p>Bu sürüm GitHub Pages üzerinde statik olarak sunulur. Kimlik doğrulama ve öğrenci verileri Appwrite Cloud tarafından yönetilir.</p></section>; }

export default function App() {
  const [user, setUser] = useState<User>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => { getCurrentUser().then(setUser).finally(()=>setReady(true)); }, []);
  async function logout() { await account.deleteSession({ sessionId: "current" }); setUser(null); }
  if (!ready) return <div className="boot">NetRota yükleniyor…</div>;
  return <Layout user={user} onLogout={()=>void logout()}><Routes><Route path="/" element={<Home user={user}/>} /><Route path="/konular" element={<Topics/>}/><Route path="/hakkinda" element={<About/>}/><Route path="/giris" element={<AuthPage mode="login" onAuthenticated={setUser}/>}/><Route path="/kayit" element={<AuthPage mode="register" onAuthenticated={setUser}/>}/><Route path="*" element={<section className="content"><h1>Sayfa bulunamadı</h1><Link className="text-link" to="/">Ana sayfaya dön</Link></section>}/></Routes></Layout>;
}
