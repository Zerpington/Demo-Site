require "test_helper"

class PostTest < ActiveSupport::TestCase
  setup do
    @user = users(:one)
  end

  test "creates a valid post" do
    post = @user.posts.build(title: "Hello World", body: "My first post.", published_at: Time.current)
    assert post.save, "Expected post to save but got errors: #{post.errors.full_messages}"
  end

  test "post belongs to user" do
    post = @user.posts.create!(title: "Belongs to test", body: "Body text.", published_at: Time.current)
    assert_equal @user, post.user
  end

  test "post can be saved as draft without published_at" do
    post = @user.posts.build(title: "Draft Post", body: "Not published yet.")
    assert post.save, "Expected draft post to save but got errors: #{post.errors.full_messages}"
    assert_nil post.published_at
  end
end
