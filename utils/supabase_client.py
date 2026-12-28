
import os
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")


def get_supabase_client(access_token=None) -> Client:
    """Create a Supabase client for the current operation."""

    if not SUPABASE_URL or not SUPABASE_KEY:
        raise ValueError(
            "Supabase credentials are missing in .env file."
        )

    client = create_client(SUPABASE_URL, SUPABASE_KEY)

    # Apply the authenticated user's token for RLS-protected queries.
    if access_token:
        client.postgrest.auth(access_token)

    return client
