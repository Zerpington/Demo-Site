import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["input", "preview", "dropzone"]

  connect() {
    this.staged = new DataTransfer()
  }

  select(event) {
    for (const file of event.target.files) {
      if (file.type.startsWith("image/")) this.staged.items.add(file)
    }
    event.target.value = ""
    this.syncInput()
    this.renderPreviews()
  }

  remove(event) {
    const index = parseInt(event.currentTarget.dataset.imageUploadIndex)
    const updated = new DataTransfer()
    Array.from(this.staged.files).forEach((file, i) => {
      if (i !== index) updated.items.add(file)
    })
    this.staged = updated
    this.syncInput()
    this.renderPreviews()
  }

  dragover(event) {
    event.preventDefault()
    this.dropzoneTarget.classList.add("dragover")
  }

  dragleave() {
    this.dropzoneTarget.classList.remove("dragover")
  }

  drop(event) {
    event.preventDefault()
    this.dropzoneTarget.classList.remove("dragover")
    for (const file of event.dataTransfer.files) {
      if (file.type.startsWith("image/")) this.staged.items.add(file)
    }
    this.syncInput()
    this.renderPreviews()
  }

  syncInput() {
    this.inputTarget.files = this.staged.files
  }

  renderPreviews() {
    this.previewTarget.innerHTML = ""
    Array.from(this.staged.files).forEach((file, index) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const item = document.createElement("div")
        item.className = "upload-preview-item"
        item.innerHTML = `
          <img src="${e.target.result}" alt="${file.name}">
          <button type="button"
            class="upload-preview-remove"
            data-action="image-upload#remove"
            data-image-upload-index="${index}"
            title="Remove">×</button>
          <span class="upload-preview-name">${file.name}</span>
        `
        this.previewTarget.appendChild(item)
      }
      reader.readAsDataURL(file)
    })
  }
}
