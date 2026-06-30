class ApplicationController < ActionController::Base
  allow_browser versions: :modern

  inertia_share do
    {
      auth: {
        user: current_user ? { id: current_user.id, email: current_user.email } : nil
      },
      flash: {
        notice: flash.notice,
        alert: flash.alert
      },
      logo_url: helpers.asset_path("logo.jpg")
    }
  end
end
