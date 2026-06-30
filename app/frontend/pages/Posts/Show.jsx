import { Link, router, usePage } from '@inertiajs/react'
import Layout from '../../components/Layout'

function formatDate(dateString) {
  if (!dateString) return null
  return new Date(dateString).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function SimpleFormat({ text }) {
  const paragraphs = (text || '').split(/\n\n+/)
  return paragraphs.map((para, i) => (
    <p key={i}>
      {para.split('\n').map((line, j, arr) => (
        <span key={j}>
          {line}
          {j < arr.length - 1 && <br />}
        </span>
      ))}
    </p>
  ))
}

export default function Show({ post }) {
  const { auth } = usePage().props
  const isOwner = auth?.user?.id === post.user_id

  function deletePost() {
    if (confirm('Delete this post?')) {
      router.delete(`/posts/${post.id}`)
    }
  }

  return (
    <Layout>
      <article className="post-show">
        <header className="post-header">
          <h1>{post.title}</h1>
          <p className="post-meta">
            {post.published_at ? formatDate(post.published_at) : <em>Draft</em>}
          </p>
        </header>

        {post.pictures.length > 0 && (
          <div className="post-pictures">
            {post.pictures.map(pic => (
              <img key={pic.id} src={pic.url} alt="Post picture" className="post-picture" />
            ))}
          </div>
        )}

        <div className="post-body">
          <SimpleFormat text={post.body} />
        </div>

        <footer className="post-footer">
          <Link href="/posts">← Back to posts</Link>
          {isOwner && (
            <>
              <Link href={`/posts/${post.id}/edit`}>Edit</Link>
              <button
                onClick={deletePost}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, font: 'inherit', color: '#dc2626' }}
              >
                Delete
              </button>
            </>
          )}
        </footer>
      </article>
    </Layout>
  )
}
