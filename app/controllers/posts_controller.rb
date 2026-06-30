class PostsController < ApplicationController
  before_action :authenticate_user!, except: %i[index show]
  before_action :set_post, only: %i[show edit update destroy]
  before_action :authorize_post!, only: %i[edit update destroy]

  def index
    @posts = Post.order(published_at: :desc, created_at: :desc)
    render inertia: 'Posts/Index', props: {
      posts: @posts.map { |post| serialize_post(post) }
    }
  end

  def show
    render inertia: 'Posts/Show', props: {
      post: serialize_post(@post)
    }
  end

  def new
    render inertia: 'Posts/New', props: {
      post: { title: '', body: '', published_at: nil, pictures: [] }
    }
  end

  def create
    @post = current_user.posts.build(post_params)
    if @post.save
      redirect_to @post, notice: "Post created."
    else
      render inertia: 'Posts/New', props: {
        post: { title: @post.title, body: @post.body, published_at: @post.published_at, pictures: [] },
        errors: @post.errors.messages.transform_values(&:first)
      }, status: :unprocessable_entity
    end
  end

  def edit
    render inertia: 'Posts/Edit', props: {
      post: serialize_post(@post)
    }
  end

  def update
    pictures = post_params[:pictures]
    if @post.update(post_params.except(:pictures))
      @post.pictures.attach(pictures) if pictures.present?
      redirect_to @post, notice: "Post updated."
    else
      render inertia: 'Posts/Edit', props: {
        post: serialize_post(@post),
        errors: @post.errors.messages.transform_values(&:first)
      }, status: :unprocessable_entity
    end
  end

  def destroy
    @post.destroy
    redirect_to posts_path, notice: "Post deleted."
  end

  private

  def set_post
    @post = Post.find(params[:id])
  end

  def authorize_post!
    redirect_to root_path, alert: "Not authorized." unless @post.user == current_user
  end

  def post_params
    params.permit(:title, :body, :published_at, pictures: [])
  end

  def serialize_post(post)
    {
      id: post.id,
      title: post.title,
      body: post.body,
      published_at: post.published_at,
      draft: post.draft?,
      user_id: post.user_id,
      pictures: post.pictures.map { |pic| { id: pic.id, url: url_for(pic) } }
    }
  end
end
