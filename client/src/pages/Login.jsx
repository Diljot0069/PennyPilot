
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { GoogleLogin } from '@react-oauth/google'
import { login as loginAction } from '../store/authSlice'
import {
  login as loginRequest,
  googleLogin as googleLoginRequest,
  saveSession,
} from '../services/authService'

export default function Login() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const change = (e) =>
    setForm((old) => ({ ...old, [e.target.name]: e.target.value }))

  const finishLogin = (result) => {
    saveSession(result)
    dispatch(loginAction({ user: result.user, token: result.token }))
    navigate(location.state?.from?.pathname || '/dashboard', {
      replace: true,
    })
  }

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)

    try {
      const result = await loginRequest(form)
      finishLogin(result)
    } catch (err) {
      setError(err.message || 'Unable to sign in.')
    } finally {
      setBusy(false)
    }
  }

  const handleGoogleSuccess = async (response) => {
    setError('')
    setBusy(true)

    try {
      const result = await googleLoginRequest(response.credential)
      finishLogin(result)
    } catch (err) {
      setError(err.message || 'Google sign-in failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="eyebrow">Welcome back</span>
          <h1>Sign in to PennyPilot</h1>
          <p>Take control of your money, one decision at a time.</p>
        </div>

        <form className="auth-form" onSubmit={submit}>
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={change}
              required
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Your password"
              value={form.password}
              onChange={change}
              required
            />
          </label>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button
            className="primary-button full-width"
            type="submit"
            disabled={busy}
          >
            {busy ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <div className="google-button">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError('Google sign-in was unsuccessful.')}
            text="continue_with"
            shape="rectangular"
            theme="outline"
            size="large"
            width="350"
          />
        </div>

        <p className="auth-switch">
          Need an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  )
}
