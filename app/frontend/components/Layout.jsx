import { Link, router, usePage } from '@inertiajs/react'

function Navbar() {
  const { auth, logo_url } = usePage().props

  function signOut() {
    router.delete('/users/sign_out')
  }

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link href="/" className="nav-brand">
          <img src={logo_url} alt="Zerpington" className="nav-logo" />
        </Link>
        <div className="nav-links">
          <Link href="/about" className="nav-link">About</Link>
          {auth.user ? (
            <>
              <Link href="/posts/new" className="nav-btn">New Post</Link>
              <button
                onClick={signOut}
                className="nav-link"
                style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', padding: 0, color: '#F0D9C0' }}
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link href="/users/sign_in" className="nav-btn">Sign In</Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default function Layout({ children }) {
  const { flash } = usePage().props

  return (
    <>
      <Navbar />
      <main className="main-content">
        {flash?.notice && <p className="flash flash-notice">{flash.notice}</p>}
        {flash?.alert && <p className="flash flash-alert">{flash.alert}</p>}
        {children}
      </main>
    </>
  )
}
