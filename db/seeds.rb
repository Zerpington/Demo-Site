# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

Page.find_or_create_by!(slug: "about") do |page|
  page.title   = "About Zerpington"
  page.content = "Welcome to Zerpington's blog — a place to share thoughts, adventures, and whatever else comes to mind. This is a personal corner of the internet, written and maintained by one fox.\n\nFeel free to browse the posts, and if you'd like to get in touch, you can find me online."
end
