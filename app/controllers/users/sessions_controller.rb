class Users::SessionsController < Devise::SessionsController
  def new
    render inertia: 'Auth/SignIn'
  end

  def create
    self.resource = warden.authenticate(auth_options)
    if resource
      set_flash_message!(:notice, :signed_in)
      sign_in(resource_name, resource)
      redirect_to after_sign_in_path_for(resource)
    else
      flash[:alert] = I18n.t('devise.failure.invalid',
        authentication_keys: resource_class.human_attribute_name(resource_class.authentication_keys.first))
      redirect_to new_user_session_path
    end
  end
end
