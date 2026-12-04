-- Prevent direct Data API invocation of the SECURITY DEFINER event-trigger function.
-- The event trigger remains enabled; event-trigger execution was verified after this privilege change.
revoke all on function public.rls_auto_enable() from public, anon, authenticated;
grant execute on function public.rls_auto_enable() to postgres;
