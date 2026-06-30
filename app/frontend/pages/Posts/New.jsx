import { useForm, Link } from '@inertiajs/react'
import Layout from '../../components/Layout'
import PostForm from '../../components/PostForm'

export default function New({ post }) {
  const form = useForm({
    title: post?.title || '',
    body: post?.body || '',
    published_at: post?.published_at || null,
    pictures: [],
  })

  function submit(e) {
    e.preventDefault()
    form.post('/posts', { forceFormData: true })
  }

  return (
    <Layout>
      <div className="post-form-page">
        <h1>New Post</h1>
        <PostForm form={form} post={post} onSubmit={submit} />
        <p><Link href="/posts">← Cancel</Link></p>
      </div>
    </Layout>
  )
}
