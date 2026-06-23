class Post < ApplicationRecord
  belongs_to :user

  def draft?
    published_at.nil?
  end
end
