# Supabase Setup Guide – SUPER SPEED XEROX

> **IMPORTANT:** Do NOT run any SQL migrations until you first inspect your existing Supabase project and approve execution.

## Step 1: Inspect Existing Supabase Schema (Read-Only)
1. Open your Supabase Dashboard → **SQL Editor**.
2. Copy and run [000_inspect_existing_schema.sql](./migrations/000_inspect_existing_schema.sql).
3. Review existing tables, columns, RLS policies, functions, storage buckets, and `admin_roles`.

## Step 2: Apply Non-Destructive Schema Migration (After Approval)
1. Once confirmed there are no conflicting table definitions, run [001_super_speed_xerox_schema.sql](./migrations/001_super_speed_xerox_schema.sql) in Supabase SQL Editor.

## Step 3: Create the Single Initial Admin Account
1. In Supabase Dashboard → **Authentication → Users → Add User**, create your owner email & password.
2. Copy that user's **User UID** and run in SQL Editor:
   ```sql
   INSERT INTO public.profiles (id, full_name, email)
   VALUES ('<OWNER_USER_UID>', 'Shop Administrator', '<OWNER_EMAIL>')
   ON CONFLICT (id) DO NOTHING;

   INSERT INTO public.admin_roles (user_id, role, is_active)
   VALUES ('<OWNER_USER_UID>', 'admin', true)
   ON CONFLICT (user_id) DO UPDATE SET is_active = true;
   ```

## Step 4: Configure Frontend Environment Variables
Create `.env.local` in the project root (copy from `.env.example`):
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
```
**NEVER** place `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` or any frontend file.
