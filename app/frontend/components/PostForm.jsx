import { useState } from 'react'
import PictureUploader from './PictureUploader'

function formatDatetimeLocal(dateString) {
  if (!dateString) return ''
  const d = new Date(dateString)
  const pad = n => n.toString().padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export default function PostForm({ form, post, isEdit = false, onSubmit }) {
  const [stagedFiles, setStagedFiles] = useState([])

  function handleFilesChange(files) {
    setStagedFiles(files)
    form.setData('pictures', files)
  }

  return (
    <form onSubmit={onSubmit}>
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
          placeholder="Post title"
        />
      </div>

      <div className="field">
        <label htmlFor="body">Body</label>
        <textarea
          id="body"
          rows={15}
          value={form.data.body}
          onChange={e => form.setData('body', e.target.value)}
          placeholder="Write your post here..."
        />
      </div>

      <div className="field">
        <label htmlFor="published_at">Publish date (leave blank to save as draft)</label>
        <input
          id="published_at"
          type="datetime-local"
          value={formatDatetimeLocal(form.data.published_at)}
          onChange={e => form.setData('published_at', e.target.value || null)}
        />
      </div>

      <div className="field">
        <label>Pictures</label>
        <PictureUploader
          postId={post?.id}
          existingPictures={post?.pictures || []}
          stagedFiles={stagedFiles}
          onFilesChange={handleFilesChange}
        />
      </div>

      <div className="form-actions">
        <input
          type="submit"
          value={isEdit ? 'Update Post' : 'Create Post'}
          disabled={form.processing}
        />
      </div>
    </form>
  )
}
