import { useState } from 'react'
import { ArrowRight, BookOpen, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { api, mensajeError } from './api'

export default function AuthScreen({ onAuthenticated }) {
  const [modoRegistro, setModoRegistro] = useState(false)
  const [correo, setCorreo] = useState('')
  const [password, setPassword] = useState('')
  const [verPassword, setVerPassword] = useState(false)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  async function enviar(event) {
    event.preventDefault()
    setError('')
    setCargando(true)
    try {
      const ruta = modoRegistro ? '/auth/register' : '/auth/login'
      const { data } = await api.post(ruta, { correo, password })
      localStorage.setItem('aula_clara_token', data.token)
      localStorage.setItem('aula_clara_correo', data.correo)
      onAuthenticated(data.correo)
    } catch (err) {
      setError(mensajeError(err))
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="auth-layout">
      <aside className="auth-aside">
        <div className="brand brand-light"><span className="brand-mark"><BookOpen size={19} /></span><span>Aula Clara</span></div>
        <div className="aside-copy">
          <span className="eyebrow">ORDEN PARA SEGUIR AVANZANDO</span>
          <h1>El aula también<br />se organiza.</h1>
          <p>Una forma más sencilla de tener a tus estudiantes y su información en un solo lugar.</p>
        </div>
        <div className="aside-note"><span className="note-dot" /> Diseñada para el día a día académico</div>
        <span className="aside-number">01 — 02</span>
      </aside>
      <section className="auth-main">
        <div className="auth-card">
          <span className="auth-kicker">BIENVENIDO{modoRegistro ? ' A AULA CLARA' : ' DE VUELTA'}</span>
          <h2>{modoRegistro ? 'Crea tu cuenta' : 'Inicia sesión'}</h2>
          <p className="auth-subtitle">{modoRegistro ? 'Regístrate para comenzar a organizar tu aula.' : 'Ingresa tus datos para continuar.'}</p>
          <form onSubmit={enviar} className="auth-form">
            <label htmlFor="correo">Correo electrónico</label>
            <div className="input-wrap"><Mail size={17} /><input id="correo" type="email" value={correo} onChange={e => setCorreo(e.target.value)} placeholder="nombre@correo.com" autoComplete="email" required maxLength={160} /></div>
            <label htmlFor="password">Contraseña</label>
            <div className="input-wrap"><LockKeyhole size={17} /><input id="password" type={verPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 8 caracteres" autoComplete={modoRegistro ? 'new-password' : 'current-password'} required minLength={8} maxLength={72} /><button className="icon-button password-toggle" type="button" aria-label={verPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} onClick={() => setVerPassword(v => !v)}>{verPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
            {error && <div className="form-error" role="alert">{error}</div>}
            <button className="button button-primary auth-submit" disabled={cargando} type="submit">{cargando ? 'Un momento…' : modoRegistro ? 'Crear cuenta' : 'Entrar'} {!cargando && <ArrowRight size={17} />}</button>
          </form>
          <p className="auth-switch">{modoRegistro ? '¿Ya tienes cuenta?' : '¿Es tu primera vez?'} <button type="button" onClick={() => { setModoRegistro(v => !v); setError('') }}>{modoRegistro ? 'Inicia sesión' : 'Crea una cuenta'}</button></p>
        </div>
        <p className="auth-footer">Hecho para aprender, pensado para organizar.</p>
      </section>
    </main>
  )
}
