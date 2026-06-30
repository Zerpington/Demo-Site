import { useState, useRef } from 'react'
import { router } from '@inertiajs/react'

export default function PictureUploader({ postId, existingPictures = [], stagedFiles, onFilesChange }) {
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef(null)

  function addFiles(fileList) {
    const updated = [...stagedFiles, ...Array.from(fileList)]
    onFilesChange(updated)
  }

  function removeStaged(index) {
    onFilesChange(stagedFiles.filter((_, i) => i !== index))
  }

  function removeExisting(pictureId) {
    if (confirm('Remove this picture?')) {
      router.delete(`/posts/${postId}/pictures/${pictureId}`)
    }
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragging(false)
    addFiles(e.dataTransfer.files)
  }

  return (
    <div>
      {existingPictures.length > 0 && (
        <>
          <p className="upload-section-label">Attached</p>
          <div className="current-pictures">
            {existingPictures.map(pic => (
              <div key={pic.id} className="current-picture-item">
                <img src={pic.url} alt="Post picture" />
                <button
                  type="button"
                  className="remove-picture"
                  onClick={() => removeExisting(pic.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      <p className="upload-section-label">Add pictures</p>
      <div
        className={`upload-dropzone${isDragging ? ' dragover' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <span>Drag &amp; drop images here, or </span>
        <span className="upload-browse-label">browse files</span>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          className="upload-hidden-input"
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {stagedFiles.length > 0 && (
        <div className="upload-preview-grid">
          {stagedFiles.map((file, i) => (
            <div key={i} className="upload-preview-item">
              <img src={URL.createObjectURL(file)} alt={file.name} />
              <span className="upload-preview-name">{file.name}</span>
              <button
                type="button"
                className="upload-preview-remove"
                onClick={() => removeStaged(i)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
