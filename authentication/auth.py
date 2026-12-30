from utils.supabase_client import get_supabase_client


def signup_user(email: str, password: str, full_name: str):
    """
    Create a new Supabase account and save the user's full name
    in Supabase user metadata.
    """
    client = get_supabase_client()

    response = client.auth.sign_up(
        {
            "email": email,
            "password": password,
            "options": {
                "data": {
                    "full_name": full_name.strip()
                }
            }
        }
    )

    return response


def login_user(email: str, password: str):
    """Sign in an existing user with email and password."""
    client = get_supabase_client()

    response = client.auth.sign_in_with_password(
        {
            "email": email,
            "password": password
        }
    )

    return response


def logout_user(access_token: str, refresh_token: str):
    """Sign out the user using the supplied Supabase session tokens."""
    if not access_token or not refresh_token:
        raise ValueError("Valid session tokens are required.")

    client = get_supabase_client()
    client.auth.set_session(access_token, refresh_token)

    response = client.auth.sign_out()
    return response


def send_password_reset(email: str):
    """Send a password reset email through Supabase."""
    client = get_supabase_client()

    response = client.auth.reset_password_for_email(email)
    return response
