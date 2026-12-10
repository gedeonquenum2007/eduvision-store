import { useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import {
  ArrowUpRight, BookOpen, GraduationCap, LayoutDashboard, LogOut,
  Plus, Search, ShieldCheck, Trash2, Upload, X, Pencil, Eye, EyeOff,
  Menu, ChevronRight, Sparkles
} from 'lucide-react'
import { isSupabaseConfigured, supabase } from './supabase'

const money = value => new Intl.NumberFormat('fr-FR').format(Number(value || 0)) + ' FCFA'
const slugify = value => value.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') 
const categories = ['Ebook', 'Formation', 'Guide pratique', 'Autre']

function SetupNotice() {
  return <main className="setup"><div className="setup-card"><span className="eyebrow">EDUVISION / CONFIGURATION</span><h1>Connexion Supabase à terminer</h1><p>Les fichiers du site sont prêts. Ajoute les deux variables Supabase dans le fichier <code>.env</code> en local, ou dans les variables d'environnement Netlify avant le déploiement.</p><p className="muted">Utilise le Project URL et la clé Publishable. Ne mets jamais de clé secrète ou service_role dans le site.</p></div></main>
}

function Header({admin = false}) {
  const [open, setOpen] = useState(false)
  return <header className="header"><div className="nav-wrap">
    <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">E</span><span>EDUVISION<span className="brand-dot">.</span></span></Link>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu"><Menu size={21}/></button>
    <nav className={open ? 'nav open' : 'nav'}>
      {admin ? <Link to="/" onClick={() => setOpen(false)}>Voir la boutique <ArrowUpRight size={15}/></Link> : <><a href="#catalogue" onClick={() => setOpen(false)}>Catalogue</a><a href="#apropos" onClick={() => setOpen(false)}>À propos</a><Link to="/admin" className="nav-admin" onClick={() => setOpen(false)}>Administration <ArrowUpRight size={15}/></Link></>}
    </nav>
  </div></header>
}

function ProductCard({product}) {
  return <article className="product-card">
    <div className="cover-wrap">
      {product.cover_url ? <img src={product.cover_url} alt={`Couverture ${product.title}`} /> : <div className="cover-placeholder"><BookOpen size={34}/><span>EDUVISION</span></div>}
      <span className="category-tag">{product.category}</span>
    </div>
    <div className="product-info">
      <h3>{product.title}</h3>
      <p>{product.description || 'Découvrez cette ressource numérique EduVision.'}</p>
      <div className="product-bottom"><strong>{money(product.price)}</strong>
        {product.chariow_url ? <a className="buy-link" href={product.chariow_url} target="_blank" rel="noreferrer">Acheter <ArrowUpRight size={16}/></a> : <span className="muted small">Bientôt disponible</span>}
      </div>
    </div>
  </article>
}

function Storefront() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('Tous')
  const [search, setSearch] = useState('')
  useEffect(() => {
    let alive = true
    supabase.from('products').select('*').eq('is_published', true).order('created_at', {ascending: false})
      .then(({data, error}) => { if (alive) { if (!error) setProducts(data || []); setLoading(false) } })
    return () => { alive = false }
  }, [])
  const shown = useMemo(() => products.filter(p => (filter === 'Tous' || p.category === filter) && `${p.title} ${p.description || ''}`.toLowerCase().includes(search.toLowerCase())), [products, filter, search])
  const filters = ['Tous', ...new Set(products.map(p => p.category).filter(Boolean))]
  return <><Header/><main>
    <section className="hero"><div className="hero-glow"></div><div className="hero-content">
      <span className="eyebrow"><Sparkles size={13}/> LE SAVOIR QUI VOUS FAIT AVANCER</span>
      <h1>Apprenez.<br/><span>Évoluez.</span><br/>Réussissez.</h1>
      <p>Des ebooks et des formations pratiques pour développer vos compétences et transformer vos ambitions en projets concrets.</p>
      <a href="#catalogue" className="button button-light">Explorer le catalogue <ArrowUpRight size={17}/></a>
      <div className="hero-note"><span className="note-line"></span> DES RESSOURCES POUR PASSER À L'ACTION</div>
    </div><div className="hero-side"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-monogram">E<span>.</span></div><div className="side-caption">EDUVISION<br/>DIGITAL KNOWLEDGE</div></div></section>
    <section className="intro-strip"><div><span className="strip-number">01</span><span>Des contenus utiles</span></div><div><span className="strip-number">02</span><span>Un accès numérique</span></div><div><span className="strip-number">03</span><span>À votre rythme</span></div></section>
    <section className="catalogue section" id="catalogue"><div className="section-heading"><div><span className="eyebrow">LA BOUTIQUE</span><h2>Explorez nos ressources<span>.</span></h2><p>Choisissez le contenu qui correspond à votre prochain objectif.</p></div><div className="catalogue-count">{products.length.toString().padStart(2,'0')} <span>RESSOURCES</span></div></div>
      <div className="catalogue-tools"><div className="filters">{filters.map(f => <button key={f} className={filter === f ? 'filter active' : 'filter'} onClick={() => setFilter(f)}>{f}</button>)}</div><label className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher une ressource"/></label></div>
      {loading ? <div className="empty-state">Chargement du catalogue…</div> : shown.length ? <div className="product-grid">{shown.map(p => <ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-state"><BookOpen size={28}/><h3>{products.length ? 'Aucun résultat' : 'Le catalogue se prépare'}</h3><p>{products.length ? 'Essayez un autre mot-clé ou une autre catégorie.' : 'Nos premières ressources seront bientôt disponibles ici.'}</p></div>}
    </section>
    <section className="about section" id="apropos"><div className="about-symbol">E<span>.</span></div><div><span className="eyebrow">NOTRE VISION</span><h2>Le savoir devient puissant lorsqu'on le met en pratique.</h2><p>EduVision sélectionne et propose des ressources numériques conçues pour vous aider à apprendre, développer vos compétences et avancer avec méthode.</p></div></section>
  </main><footer className="footer"><Link to="/" className="brand"><span className="brand-mark">E</span><span>EDUVISION<span className="brand-dot">.</span></span></Link><span>© {new Date().getFullYear()} EduVision. Tous droits réservés.</span><a href="#catalogue">Retour en haut ↑</a></footer></>
}

function AdminLogin({onLogin}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('')
    const {data, error} = await supabase.auth.signInWithPassword({email, password})
    setBusy(false)
    if (error) setError('Connexion impossible. Vérifie ton adresse e-mail et ton mot de passe.')
    else onLogin(data.user)
  }
  return <div className="login-shell"><div className="login-card"><Link to="/" className="brand"><span className="brand-mark">E</span><span>EDUVISION<span className="brand-dot">.</span></span></Link><div className="login-icon"><ShieldCheck size={25}/></div><span className="eyebrow">ESPACE SÉCURISÉ</span><h1>Administration</h1><p className="muted">Connectez-vous pour gérer votre catalogue EduVision.</p><form onSubmit={submit} className="form-stack"><label>Adresse e-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="vous@exemple.com" required autoComplete="username"/></label><label>Mot de passe<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Votre mot de passe" required autoComplete="current-password"/></label>{error && <div className="form-error">{error}</div>}<button className="button button-dark full" disabled={busy}>{busy ? 'Connexion…' : 'Se connecter'} <ArrowUpRight size={16}/></button></form><Link to="/" className="back-link">← Retour à la boutique</Link></div></div>
}

function ProductEditor({product, onClose, onSaved}) {
  const [form, setForm] = useState({title: product?.title || '', description: product?.description || '', category: product?.category || 'Ebook', price: product?.price ?? '', chariow_url: product?.chariow_url || '', is_published: product?.is_published || false, cover_url: product?.cover_url || ''})
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const change = (key, value) => setForm(old => ({...old, [key]: value}))
  async function save(e) {
    e.preventDefault(); setBusy(true); setError('')
    try {
      let cover_url = form.cover_url
      if (file) {
        const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
        const path = `${crypto.randomUUID()}.${ext}`
        const {error: uploadError} = await supabase.storage.from('product-covers').upload(path, file, {upsert: false, contentType: file.type})
        if (uploadError) throw uploadError
        cover_url = supabase.storage.from('product-covers').getPublicUrl(path).data.publicUrl
      }
      const payload = {...form, price: Number(form.price), slug: slugify(form.title) + (product?.id ? `-${product.id.slice(0,6)}` : `-${Date.now().toString().slice(-6)}`), cover_url, updated_at: new Date().toISOString()}
      const result = product
        ? await supabase.from('products').update(payload).eq('id', product.id)
        : await supabase.from('products').insert(payload)
      if (result.error) throw result.error
      onSaved()
    } catch (err) { setError(err.message || 'Une erreur est survenue. Vérifie les informations et réessaie.') }
    finally { setBusy(false) }
  }
  return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget) onClose()}}><div className="editor-modal"><div className="modal-head"><div><span className="eyebrow">{product ? 'MODIFIER' : 'NOUVEAU PRODUIT'}</span><h2>{product ? 'Modifier la ressource' : 'Ajouter une ressource'}</h2></div><button className="icon-button" onClick={onClose}><X size={20}/></button></div>
    <form onSubmit={save} className="editor-form"><label>Titre du produit<input value={form.title} onChange={e=>change('title',e.target.value)} required placeholder="Ex. Tout savoir sur l'importation depuis la Chine"/></label><div className="form-row"><label>Catégorie<select value={form.category} onChange={e=>change('category',e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label>Prix (FCFA)<input type="number" min="0" step="1" value={form.price} onChange={e=>change('price',e.target.value)} required placeholder="5000"/></label></div><label>Description<textarea rows="4" value={form.description} onChange={e=>change('description',e.target.value)} placeholder="Présentez les bénéfices de cette ressource…"/></label><label>Lien d'achat Chariow<input type="url" value={form.chariow_url} onChange={e=>change('chariow_url',e.target.value)} placeholder="https://…"/></label><label className="upload-box"><Upload size={19}/><span>{file ? file.name : 'Ajouter une couverture (JPG, PNG ou WebP)'}</span><input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>setFile(e.target.files?.[0] || null)}/></label>{form.cover_url && !file && <img className="cover-preview" src={form.cover_url} alt="Couverture actuelle"/>}<label className="check-row"><input type="checkbox" checked={form.is_published} onChange={e=>change('is_published',e.target.checked)}/> Publier ce produit dans la boutique</label>{error && <div className="form-error">{error}</div>}<div className="modal-actions"><button type="button" className="button button-outline" onClick={onClose}>Annuler</button><button className="button button-dark" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer'} <ArrowUpRight size={16}/></button></div></form>
  </div></div>
}

function AdminDashboard({user, onLogout}) {
  const [products, setProducts] = useState([])
  const [editing, setEditing] = useState(null)
  const [creating, setCreating] = useState(false)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [authorized, setAuthorized] = useState(null)
  async function load() {
    setLoading(true)
    const {data, error} = await supabase.from('products').select('*').order('created_at', {ascending: false})
    if (error) setMessage('Impossible de charger les produits : ' + error.message)
    else setProducts(data || [])
    setLoading(false)
  }
  useEffect(() => {
    let alive = true
    supabase.from('admins').select('user_id').eq('user_id', user.id).maybeSingle().then(({data, error}) => {
      if (!alive) return
      if (error || !data) setAuthorized(false)
      else { setAuthorized(true); load() }
    })
    return () => { alive = false }
  }, [user.id])
  async function remove(p) {
    if (!confirm(`Supprimer « ${p.title} » ? Cette action est définitive.`)) return
    const {error} = await supabase.from('products').delete().eq('id', p.id)
    if (error) setMessage(error.message)
    else { setMessage('Produit supprimé.'); load() }
  }
  async function toggle(p) {
    const {error} = await supabase.from('products').update({is_published: !p.is_published, updated_at: new Date().toISOString()}).eq('id', p.id)
    if (error) setMessage(error.message); else load()
  }
  if (authorized === null) return <div className="admin-loading">Vérification des droits administrateur…</div>
  if (!authorized) return <div className="login-shell"><div className="login-card"><div className="login-icon"><ShieldCheck size={25}/></div><h1>Accès non autorisé</h1><p className="muted">Ce compte n'est pas enregistré comme administrateur EduVision.</p><button className="button button-dark full" onClick={onLogout}>Se déconnecter</button></div></div>
  return <div className="admin-layout"><aside className="sidebar"><Link to="/" className="brand"><span className="brand-mark">E</span><span>EDUVISION<span className="brand-dot">.</span></span></Link><div className="side-label">ESPACE DE GESTION</div><div className="side-active"><LayoutDashboard size={17}/> Tableau de bord</div><div className="sidebar-bottom"><span className="admin-email">{user.email}</span><button onClick={onLogout}><LogOut size={16}/> Déconnexion</button></div></aside><main className="admin-main"><div className="admin-top"><div><span className="eyebrow">EDUVISION / ADMIN</span><h1>Tableau de bord</h1><p className="muted">Gérez vos ebooks et formations depuis un seul endroit.</p></div><Link to="/" className="button button-outline">Voir la boutique <ArrowUpRight size={16}/></Link></div>
    <div className="stats-grid"><div className="stat-card"><span>RESSOURCES</span><strong>{products.length}</strong><small>Total du catalogue</small></div><div className="stat-card"><span>PUBLIÉES</span><strong>{products.filter(p=>p.is_published).length}</strong><small>Visibles en boutique</small></div><div className="stat-card"><span>BROUILLONS</span><strong>{products.filter(p=>!p.is_published).length}</strong><small>Non visibles au public</small></div></div>
    <div className="products-admin-head"><div><h2>Vos produits</h2><p className="muted">Ajoutez et gérez vos ressources numériques.</p></div><button className="button button-dark" onClick={()=>setCreating(true)}><Plus size={17}/> Ajouter un produit</button></div>
    {message && <div className="notice">{message}<button onClick={()=>setMessage('')}><X size={15}/></button></div>}
    {loading ? <div className="empty-state">Chargement…</div> : products.length ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>PRODUIT</th><th>CATÉGORIE</th><th>PRIX</th><th>STATUT</th><th>ACTIONS</th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td><div className="table-product">{p.cover_url ? <img src={p.cover_url} alt=""/> : <div className="mini-placeholder"><BookOpen size={16}/></div>}<strong>{p.title}</strong></div></td><td>{p.category}</td><td>{money(p.price)}</td><td><span className={p.is_published ? 'status published' : 'status draft'}>{p.is_published ? 'Publié' : 'Brouillon'}</span></td><td><div className="row-actions"><button title={p.is_published ? 'Dépublier' : 'Publier'} onClick={()=>toggle(p)}>{p.is_published ? <EyeOff size={16}/> : <Eye size={16}/>}</button><button title="Modifier" onClick={()=>setEditing(p)}><Pencil size={16}/></button><button title="Supprimer" onClick={()=>remove(p)}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div> : <div className="empty-state"><BookOpen size={28}/><h3>Votre catalogue est vide</h3><p>Ajoutez votre premier ebook ou votre première formation.</p><button className="button button-dark" onClick={()=>setCreating(true)}><Plus size={17}/> Ajouter un produit</button></div>}
  </main>{(creating || editing) && <ProductEditor product={editing} onClose={()=>{setCreating(false);setEditing(null)}} onSaved={()=>{setCreating(false);setEditing(null);setMessage('Produit enregistré avec succès.');load()}}/>}</div>
}

function Admin() {
  const [session, setSession] = useState(null)
  const [ready, setReady] = useState(false)
  const navigate = useNavigate()
  useEffect(() => {
    supabase.auth.getSession().then(({data}) => { setSession(data.session); setReady(true) })
    const {data: listener} = supabase.auth.onAuthStateChange((_event, next) => setSession(next))
    return () => listener.subscription.unsubscribe()
  }, [])
  async function logout() { await supabase.auth.signOut(); setSession(null); navigate('/admin') }
  if (!ready) return <div className="admin-loading">Chargement…</div>
  return session?.user ? <AdminDashboard user={session.user} onLogout={logout}/> : <><Header admin/><AdminLogin onLogin={user=>setSession({user})}/></>
}

export default function App() {
  if (!isSupabaseConfigured) return <SetupNotice/>
  return <Routes><Route path="/" element={<Storefront/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<Storefront/>}/></Routes>
}
