import { useCallback, useEffect, useMemo, useState } from 'react'
import { BookOpen, Search, Plus, Users, GraduationCap, Pencil, Trash2, LogOut, X, ChevronDown, RefreshCw, ArrowUpRight } from 'lucide-react'
import AuthScreen from './AuthScreen'
import { api, mensajeError } from './api'

const FORM_VACIO = { codigo: '', dni: '', nombres: '', apellidos: '', correoElectronico: '', carreraProfesional: '' }
const INICIALES = ['#d8e8dd', '#f0e4d1', '#dce6f1', '#efe0e3', '#e9e8d3']

function iniciales(estudiante) {
  return `${estudiante.nombres?.trim()?.[0] || ''}${estudiante.apellidos?.trim()?.[0] || ''}`.toUpperCase()
}

function ModalEstudiante({ estudiante, onClose, onSave }) {
  const [datos, setDatos] = useState(estudiante || FORM_VACIO)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)
  const cambio = event => setDatos({ ...datos, [event.target.name]: event.target.value })
  async function guardar(event) {
    event.preventDefault()
    setError('')
    setGuardando(true)
    try { await onSave(datos); onClose() }
    catch (e) { setError(mensajeError(e)) }
    finally { setGuardando(false) }
  }

  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="student-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-head"><div><span className="eyebrow">FICHA ACADÉMICA</span><h2 id="modal-title">{estudiante ? 'Editar estudiante' : 'Nuevo estudiante'}</h2></div><button className="icon-button" onClick={onClose} aria-label="Cerrar"><X size={20} /></button></div>
      <p className="modal-intro">{estudiante ? 'Actualiza los datos que necesites.' : 'Completa la información para agregarlo a la lista.'}</p>
      <form className="student-form" onSubmit={guardar}>
        <div className="form-grid">
          <label>Código<input name="codigo" value={datos.codigo} onChange={cambio} required maxLength="20" placeholder="Ej. 20240125" /></label>
          <label>DNI<input name="dni" inputMode="numeric" value={datos.dni} onChange={cambio} required pattern="[0-9]{8}" maxLength="8" placeholder="8 dígitos" /></label>
          <label>Nombres<input name="nombres" value={datos.nombres} onChange={cambio} required maxLength="80" placeholder="Nombres" /></label>
          <label>Apellidos<input name="apellidos" value={datos.apellidos} onChange={cambio} required maxLength="80" placeholder="Apellidos" /></label>
          <label className="form-span">Correo electrónico<input name="correoElectronico" type="email" value={datos.correoElectronico} onChange={cambio} required maxLength="160" placeholder="nombre@correo.com" /></label>
          <label className="form-span">Carrera profesional<input name="carreraProfesional" value={datos.carreraProfesional} onChange={cambio} required maxLength="120" placeholder="Ej. Ingeniería de Sistemas" /></label>
        </div>
        {error && <div className="form-error" role="alert">{error}</div>}
        <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancelar</button><button type="submit" disabled={guardando} className="button button-primary">{guardando ? 'Guardando…' : estudiante ? 'Guardar cambios' : 'Agregar estudiante'}</button></div>
      </form>
    </section>
  </div>
}

function Dashboard({ correo, onLogout }) {
  const [estudiantes, setEstudiantes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [busqueda, setBusqueda] = useState('')
  const [modal, setModal] = useState(null)
  const [error, setError] = useState('')
  const cargar = useCallback(async () => {
    setCargando(true); setError('')
    try { const { data } = await api.get('/students'); setEstudiantes(data) }
    catch (err) { if (err.response?.status === 401) onLogout(); else setError(mensajeError(err)) }
    finally { setCargando(false) }
  }, [onLogout])
  useEffect(() => { cargar() }, [cargar])

  const filtrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase()
    if (!texto) return estudiantes
    return estudiantes.filter(item => [item.codigo, item.dni, item.nombres, item.apellidos, item.correoElectronico, item.carreraProfesional].some(value => value?.toLowerCase().includes(texto)))
  }, [estudiantes, busqueda])

  async function guardar(datos) {
    if (datos.id) await api.put(`/students/${datos.id}`, datos)
    else await api.post('/students', datos)
    await cargar()
  }
  async function eliminar(item) {
    if (!window.confirm(`¿Eliminar a ${item.nombres} ${item.apellidos}? Esta acción no se puede deshacer.`)) return
    try { await api.delete(`/students/${item.id}`); await cargar() }
    catch (err) { setError(mensajeError(err)) }
  }
  const nombreUsuario = correo?.split('@')[0]?.replace(/[._-]/g, ' ') || 'docente'

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand brand-light" href="#inicio"><span className="brand-mark"><BookOpen size={19} /></span><span>Aula Clara</span></a>
      <div className="sidebar-label">ESPACIO ACADÉMICO</div>
      <button className="nav-item active"><Users size={18} /><span>Estudiantes</span><span className="nav-count">{estudiantes.length}</span></button>
      <div className="sidebar-bottom"><div className="side-note"><span>✳</span><p>Una clase organizada<br />deja espacio para aprender.</p></div><div className="account-row"><div className="account-avatar">{nombreUsuario[0]?.toUpperCase()}</div><div className="account-meta"><strong>{nombreUsuario}</strong><span>Cuenta personal</span></div><button className="icon-button logout-button" onClick={onLogout} title="Cerrar sesión" aria-label="Cerrar sesión"><LogOut size={17} /></button></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb">Aula Clara <span>/</span> <strong>Estudiantes</strong></div><div className="topbar-user"><span className="online-dot" /> Sesión activa <ChevronDown size={14} /></div></header>
      <div className="page-content">
        <div className="page-heading"><div><span className="eyebrow">TU ESPACIO DE TRABAJO</span><h1>Estudiantes<span className="heading-period">.</span></h1><p>El seguimiento de tu aula, en un solo lugar.</p></div><button className="button button-primary add-button" onClick={() => setModal({ ...FORM_VACIO })}><Plus size={18} /> Agregar estudiante</button></div>
        <section className="summary-grid" aria-label="Resumen"><article className="summary-card summary-main"><div className="summary-top"><span className="summary-icon"><Users size={19} /></span><span className="summary-caption">REGISTRO ACTUAL</span></div><strong>{estudiantes.length.toString().padStart(2, '0')}</strong><span className="summary-foot">{estudiantes.length === 1 ? 'estudiante registrado' : 'estudiantes registrados'}<ArrowUpRight size={15} /></span><span className="summary-watermark">01</span></article><article className="summary-card"><div className="summary-top"><span className="summary-icon summary-icon-warm"><GraduationCap size={20} /></span><span className="summary-caption">CARRERAS</span></div><strong>{new Set(estudiantes.map(e => e.carreraProfesional)).size.toString().padStart(2, '0')}</strong><span className="summary-foot">programas representados</span></article><article className="summary-card summary-tip"><span className="tip-star">✳</span><span className="summary-caption">UN DATO ÚTIL</span><p>Mantén los datos actualizados para que cada búsqueda sea más rápida.</p><span className="tip-line" /></article></section>
        <section className="list-section">
          <div className="list-header"><div><h2>Lista de estudiantes</h2><p>Consulta y administra la información de tu aula.</p></div><div className="list-tools"><div className="search-box"><Search size={17} /><input aria-label="Buscar estudiantes" placeholder="Buscar por nombre, código…" value={busqueda} onChange={e => setBusqueda(e.target.value)} /><kbd>⌘ K</kbd></div><button className="icon-button refresh-button" title="Actualizar lista" onClick={cargar}><RefreshCw size={17} /></button></div></div>
          {error && <div className="page-error" role="alert">{error}<button className="text-button" onClick={cargar}>Reintentar</button></div>}
          <div className="table-wrap"><table><thead><tr><th>ESTUDIANTE</th><th>CÓDIGO</th><th>DNI</th><th>CARRERA PROFESIONAL</th><th>CORREO</th><th><span className="sr-only">Acciones</span></th></tr></thead><tbody>
            {cargando ? <tr><td className="table-message" colSpan="6"><span className="loader" /> Cargando estudiantes…</td></tr> : filtrados.length === 0 ? <tr><td colSpan="6" className="table-message"><div className="empty-state"><span className="empty-icon"><Users size={22} /></span><strong>{busqueda ? 'No encontramos coincidencias' : 'Todavía no hay estudiantes'}</strong><span>{busqueda ? 'Prueba con otro nombre, código o carrera.' : 'Cuando agregues a alguien, aparecerá en esta lista.'}</span>{!busqueda && <button className="text-button" onClick={() => setModal({ ...FORM_VACIO })}>Agregar el primero <ArrowUpRight size={14} /></button>}</div></td></tr> : filtrados.map((item, index) => <tr key={item.id}><td><div className="student-cell"><span className="student-avatar" style={{ background: INICIALES[index % INICIALES.length] }}>{iniciales(item)}</span><span className="student-name"><strong>{item.nombres} {item.apellidos}</strong><small>{item.correoElectronico}</small></span></div></td><td><span className="code-pill">{item.codigo}</span></td><td>{item.dni}</td><td><span className="career-text">{item.carreraProfesional}</span></td><td className="email-cell">{item.correoElectronico}</td><td><div className="row-actions"><button className="icon-button" title="Editar" aria-label={`Editar a ${item.nombres}`} onClick={() => setModal({ ...item })}><Pencil size={16} /></button><button className="icon-button delete-action" title="Eliminar" aria-label={`Eliminar a ${item.nombres}`} onClick={() => eliminar(item)}><Trash2 size={16} /></button></div></td></tr>)}
          </tbody></table></div>
          <div className="table-footer"><span>Mostrando <strong>{filtrados.length}</strong> de <strong>{estudiantes.length}</strong> registros</span><span>Los cambios se guardan al momento</span></div>
        </section>
        <footer className="page-footer"><span>Aula Clara <span className="footer-separator">·</span> Gestión académica sencilla</span><span>Un espacio a la vez.</span></footer>
      </div>
    </main>
    {modal && <ModalEstudiante estudiante={modal.id ? modal : null} onClose={() => setModal(null)} onSave={guardar} />}
  </div>
}

export default function App() {
  const [correo, setCorreo] = useState(() => localStorage.getItem('aula_clara_correo'))
  const logout = useCallback(() => { localStorage.removeItem('aula_clara_token'); localStorage.removeItem('aula_clara_correo'); setCorreo(null) }, [])
  return correo ? <Dashboard correo={correo} onLogout={logout} /> : <AuthScreen onAuthenticated={setCorreo} />
}
