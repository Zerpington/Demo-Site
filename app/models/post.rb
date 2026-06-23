class Post < ApplicationRecord
  belongs_to :user
  has_many_attached :pictures

  def draft?
    published_at.nil?
  end
end
