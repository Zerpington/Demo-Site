import { Link, router, usePage } from '@inertiajs/react'
import Layout from '../../components/Layout'

function formatDate(dateString) {
  if (!dateString) return null
  return new Date(dateString).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function PostCollage({ postId, pictures }) {
  const count = pictures.length
  const countClass = count === 1 ? 'count-1' : count === 2 ? 'count-2' : count === 3 ? 'count-3' : 'count-4'
  const displayed = pictures.slice(0, 4)

  return (
    <Link href={`/posts/${postId}`}>
      <div className={`post-card-collage ${countClass}`}>
        {displayed.map((pic, i) => (
          <div key={pic.id} className="collage-cell">
            <img src={pic.url} alt="" className="collage-img" />
            {i === 3 && count > 4 && (
              <span className="collage-more">+{count - 4}</span>
            )}
          </div>
        ))}
      </div>
    </Link>
  )
}

export default function Index({ posts }) {
  const { auth } = usePage().props
  const currentUserId = auth?.user?.id

  const visiblePosts = posts.filter(post => !post.draft || post.user_id === currentUserId)

  function deletePost(post) {
    if (confirm('Delete this post?')) {
      router.delete(`/posts/${post.id}`)
    }
  }

  return (
    <Layout>
      <div className="posts-index">
        <h1>Blog Posts</h1>
        {visiblePosts.length > 0 ? (
          <div className="posts-list">
            {visiblePosts.map(post => (
              <article key={post.id} className="post-card">
                {post.pictures.length > 0 && (
                  <PostCollage postId={post.id} pictures={post.pictures} />
                )}
                <div className="post-card-body">
                  <h2><Link href={`/posts/${post.id}`}>{post.title}</Link></h2>
                  <p className="post-meta">
                    {post.published_at ? formatDate(post.published_at) : <em>Draft</em>}
                  </p>
                  <p className="post-excerpt">{post.body?.slice(0, 200)}</p>
                  <div className="post-actions">
                    <Link href={`/posts/${post.id}`}>Read more →</Link>
                    {currentUserId === post.user_id && (
                      <>
                        <Link href={`/posts/${post.id}/edit`}>Edit</Link>
                        <button
                          onClick={() => deletePost(post)}
                          className="danger"
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, font: 'inherit', color: '#dc2626' }}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-state">
            No posts yet.{' '}
            {currentUserId && <Link href="/posts/new">Write the first one!</Link>}
          </p>
        )}
      </div>
    </Layout>
  )
}
