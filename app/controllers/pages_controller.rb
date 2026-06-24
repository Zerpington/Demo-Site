class PagesController < ApplicationController
  before_action :authenticate_user!, only: %i[edit update]
  before_action :set_page

  def about
  end

  def edit
  end

  def update
    if @page.update(page_params)
      redirect_to about_path, notice: "About page updated."
    else
      render :edit, status: :unprocessable_entity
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
    params.require(:page).permit(:title, :content)
  end
end
