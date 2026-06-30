import { useForm } from '@inertiajs/react'
import Layout from '../../components/Layout'

export default function SignIn() {
  const form = useForm({
    user: { email: '', password: '' },
  })

  function submit(e) {
    e.preventDefault()
    form.post('/users/sign_in')
  }

  return (
    <Layout>
      <div className="sign-in-page">
        <h1>Sign In</h1>

        <form onSubmit={submit} className="sign-in-form">
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={form.data.user.email}
              onChange={e => form.setData('user', { ...form.data.user, email: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={form.data.user.password}
              onChange={e => form.setData('user', { ...form.data.user, password: e.target.value })}
            />
          </div>

          <div className="form-actions">
            <input type="submit" value="Sign In" disabled={form.processing} />
          </div>
        </form>
      </div>
    </Layout>
  )
}
