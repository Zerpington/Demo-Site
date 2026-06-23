class PostPicturesController < ApplicationController
  before_action :authenticate_user!
  before_action :set_post
  before_action :authorize_post!

  def destroy
    @post.pictures.attachments.find(params[:id]).purge
    redirect_to edit_post_path(@post), notice: "Picture removed."
  end

  private

  def set_post
    @post = Post.find(params[:post_id])
  end

  def authorize_post!
    redirect_to root_path, alert: "Not authorized." unless @post.user == current_user
  end
end
