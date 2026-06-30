import { useForm, Link } from '@inertiajs/react'
import Layout from '../../components/Layout'

export default function Edit({ page }) {
  const form = useForm({
    title: page.title,
    content: page.content,
  })

  function submit(e) {
    e.preventDefault()
    form.patch('/about')
  }

  return (
    <Layout>
      <div className="post-form-page">
        <h1>Edit About Page</h1>

        <form onSubmit={submit}>
          {Object.keys(form.errors).length > 0 && (
            <div className="form-errors">
              <ul>
                {Object.entries(form.errors).map(([field, message]) => (
                  <li key={field}>{message}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="field">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              type="text"
              value={form.data.title}
              onChange={e => form.setData('title', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              rows={15}
              value={form.data.content}
              onChange={e => form.setData('content', e.target.value)}
            />
          </div>

          <div className="form-actions">
            <input type="submit" value="Save" disabled={form.processing} />
            <Link href="/about" style={{ marginLeft: '1rem' }}>Cancel</Link>
          </div>
        </form>
      </div>
    </Layout>
  )
}
