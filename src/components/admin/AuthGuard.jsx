import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { supabase } from '@src/lib/supabaseClient';

export default function AuthGuard({ children }) {
  const [session, setSession] = useState(null);
  const [, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session: currentSession },
      } = await supabase.auth.getSession();
      setSession(currentSession);

      if (!currentSession && router.pathname !== '/admin/login') {
        router.push('/admin/login');
      }
      setLoading(false);
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      if (!newSession && router.pathname !== '/admin/login') {
        router.push('/admin/login');
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  return session || router.pathname === '/admin/login' ? children : null;
}
