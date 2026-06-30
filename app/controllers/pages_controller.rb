class PagesController < ApplicationController
  before_action :authenticate_user!, only: %i[edit update]
  before_action :set_page

  def about
    render inertia: 'Pages/About', props: {
      page: { title: @page.title, content: @page.content }
    }
  end

  def edit
    render inertia: 'Pages/Edit', props: {
      page: { title: @page.title, content: @page.content }
    }
  end

  def update
    if @page.update(page_params)
      redirect_to about_path, notice: "About page updated."
    else
      render inertia: 'Pages/Edit', props: {
        page: { title: @page.title, content: @page.content },
        errors: @page.errors.messages.transform_values(&:first)
      }, status: :unprocessable_entity
    end
  end

  private

  def set_page
    @page = Page.find_or_create_by!(slug: "about") do |p|
      p.title   = "About"
      p.content = ""
    end
  end

  def page_params
    params.permit(:title, :content)
  end
end
