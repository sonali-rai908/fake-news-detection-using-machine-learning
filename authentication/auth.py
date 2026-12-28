
from utils.supabase_client import get_supabase_client


def signup_user(email: str, password: str):
    """Register a new user."""

    client = get_supabase_client()

    response = client.auth.sign_up({
        "email": email,
        "password": password
    })

    return response


def login_user(email: str, password: str):
    """Authenticate an existing user."""

    client = get_supabase_client()

    response = client.auth.sign_in_with_password({
        "email": email,
        "password": password
    })

    return response


def logout_user(access_token: str, refresh_token: str):
    """Logout the authenticated user session."""

    if not access_token or not refresh_token:
        raise ValueError("Valid session tokens are required.")

    client = get_supabase_client()

    client.auth.set_session(
        access_token,
        refresh_token
    )

    response = client.auth.sign_out()

    return response


def send_password_reset(email: str):
    """Send password reset email."""

    client = get_supabase_client()

    response = client.auth.reset_password_for_email(email)

    return response
