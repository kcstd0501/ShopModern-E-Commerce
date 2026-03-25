from supabase import create_client, Client
from core.config import settings

def get_supabase_client() -> Client:
    """獲取 Supabase 客戶端實例"""
    return create_client(settings.supabase_url, settings.supabase_key)
