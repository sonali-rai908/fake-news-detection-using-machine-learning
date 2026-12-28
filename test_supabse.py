from utils.supabase_client import get_supabase_client

try:
    supabase = get_supabase_client()
    print("Supabase client created successfully!")

except Exception as e:
    print("Connection failed:", e)