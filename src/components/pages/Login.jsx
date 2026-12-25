import { useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { firebaseAuth, googleAuthProvider } from '../../config/firebase.js';
import { trips } from '../../data/Trips';
import BrandLogo from '../ui/BrandLogo';

const authImage = trips.find((t) => t.id === 4)?.image || trips[0].image;

function getFriendlyAuthError(code) {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password. Please double-check and try again.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try logging in instead.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in was cancelled before completing.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your connection and try again.';
    default:
      return 'Unable to complete authentication right now. Please try again.';
  }
}

const Auth = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const isLogin = searchParams.get('mode') !== 'signup';
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({ email: '', password: '' });

  const redirectTo =
    location.state?.from?.pathname
      ? `${location.state.from.pathname}${location.state.from.search || ''}`
      : '/trips';

  const switchMode = (loginMode) => {
    setErrorMsg('');
    setSearchParams({ mode: loginMode ? 'login' : 'signup' }, { replace: true });
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const email = form.email.trim();
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(firebaseAuth, email, form.password);
      } else {
        await createUserWithEmailAndPassword(firebaseAuth, email, form.password);
      }
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setErrorMsg(getFriendlyAuthError(error?.code));
    } finally {
      setLoading(false);
    }
  };

  const handleWithGoogle = async () => {
    setErrorMsg('');
    setGoogleLoading(true);
    try {
      await signInWithPopup(firebaseAuth, googleAuthProvider);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setErrorMsg(getFriendlyAuthError(error?.code));
    } finally {
      setGoogleLoading(false);
    }
  };

  const busy = loading || googleLoading;

  return (
    <section className="w-auth-wrap w-auth-full-photo">
      <img src={authImage} alt="" aria-hidden="true" className="w-auth-bg-img" />
      <div className="w-auth-bg-scrim" aria-hidden="true" />

      {/* Left Glass Brand Column (Desktop) */}
      <div className="w-auth-visual">
        <div className="w-auth-visual-inner w-auth-glass-slab">
          <p className="w-eyebrow" style={{ color: '#F7D9C4' }}>
            Wanderly Member Access
          </p>
          <h2
            style={{
              color: '#FFFFFF',
              fontSize: 'clamp(1.85rem, 2.8vw, 2.5rem)',
              lineHeight: 1.18,
              marginBottom: '1rem',
            }}
          >
            Your next international story starts here.
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.96rem', marginBottom: '1.5rem' }}>
            Sign in to reserve curated trips, manage upcoming itineraries, and keep every travel
            detail organized in one secure account.
          </p>
          <div className="d-flex flex-column gap-2" style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.9)' }}>
            <span className="d-inline-flex align-items-center gap-2">
              <CheckCircle2 size={16} style={{ color: 'var(--w-coral-400)' }} />
              Instant live pricing across all {trips.length} destinations
            </span>
            <span className="d-inline-flex align-items-center gap-2">
              <CheckCircle2 size={16} style={{ color: 'var(--w-coral-400)' }} />
              Secure Firebase Authentication &amp; Cloud Firestore storage
            </span>
            <span className="d-inline-flex align-items-center gap-2">
              <CheckCircle2 size={16} style={{ color: 'var(--w-coral-400)' }} />
              Track confirmed bookings anytime from My Bookings
            </span>
          </div>
        </div>
      </div>

      {/* Right Auth Form Column */}
      <div className="w-auth-panel">
        <div className="w-auth-card">
          <div className="d-lg-none mb-4">
            <BrandLogo />
          </div>

          <h1 className="h3 fw-bold mb-1" style={{ color: 'var(--w-ocean-900)' }}>
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="mb-4" style={{ fontSize: '0.92rem' }}>
            {isLogin
              ? 'Sign in to access your bookings and reserve trips.'
              : 'Join Wanderly to book trips and track your itineraries.'}
          </p>

          <div className="w-auth-tabs" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              role="tab"
              aria-selected={isLogin}
              className={`w-auth-tab ${isLogin ? 'is-active' : ''}`}
              onClick={() => switchMode(true)}
            >
              Log in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isLogin}
              className={`w-auth-tab ${!isLogin ? 'is-active' : ''}`}
              onClick={() => switchMode(false)}
            >
              Sign up
            </button>
          </div>

          {errorMsg && (
            <div className="w-alert w-alert-danger mb-3" role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="d-flex flex-column gap-3">
            <div className="w-field">
              <label htmlFor="auth-email" className="w-label">
                Email address
              </label>
              <div className="w-input-icon-wrap">
                <span className="w-input-icon">
                  <Mail size={16} />
                </span>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  className="w-input w-input-with-icon"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  disabled={busy}
                  required
                />
              </div>
            </div>

            <div className="w-field">
              <label htmlFor="auth-password" className="w-label">
                Password
              </label>
              <div className="w-input-icon-wrap">
                <span className="w-input-icon">
                  <Lock size={16} />
                </span>
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                  className="w-input w-input-with-icon"
                  style={{ paddingRight: '2.75rem' }}
                  placeholder={isLogin ? 'Enter your password' : 'Minimum 6 characters'}
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  disabled={busy}
                  required
                />
                <button
                  type="button"
                  className="w-input-action"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button type="submit" className="w-btn w-btn-coral w-btn-lg w-100 mt-1" disabled={busy}>
              {loading ? (
                <span className="w-loader-inline">
                  <span className="w-loader-ring w-loader-ring-sm" aria-hidden="true" />
                  <span>{isLogin ? 'Signing in...' : 'Creating account...'}</span>
                </span>
              ) : isLogin ? (
                'Log in'
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="w-divider">or continue with</div>

          <button
            type="button"
            className="w-btn w-btn-outline w-btn-lg w-100"
            onClick={handleWithGoogle}
            disabled={busy}
          >
            {googleLoading ? (
              <span className="w-loader-inline">
                <span className="w-loader-ring w-loader-ring-sm" aria-hidden="true" />
                <span>Connecting to Google...</span>
              </span>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.88Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.1A12 12 0 0 0 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.28A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.56.38-2.28v-3.1H1.26A12 12 0 0 0 0 12c0 1.94.46 3.77 1.26 5.38l4.01-3.1Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.76c1.76 0 3.34.61 4.59 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.26 6.62l4.01 3.1C6.22 6.87 8.87 4.76 12 4.76Z"
                  />
                </svg>
                <span>Continue with Google</span>
              </>
            )}
          </button>

          <p
            className="d-flex align-items-center justify-content-center gap-1 mt-4 mb-0 text-center"
            style={{ fontSize: '0.78rem', color: 'var(--w-text-muted)' }}
          >
            <ShieldCheck size={14} style={{ color: 'var(--w-teal-600)' }} />
            Protected by Firebase Authentication
          </p>
        </div>
      </div>
    </section>
  );
};

export default Auth;
