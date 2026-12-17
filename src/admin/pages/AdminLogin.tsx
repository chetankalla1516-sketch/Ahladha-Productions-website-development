import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { getSupabaseClientSafe } = await import('@/lib/supabase');
      const supabase = getSupabaseClientSafe();
      if (!supabase) {
        setError(
          'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
        );
        setLoading(false);
        return;
      }
      const { error: err } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (err) throw err;
      navigate('/admin', { replace: true });
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex min-h-svh items-center justify-center bg-ink px-6">
      <Container full className="py-20">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center text-ink font-display font-bold text-lg mx-auto mb-4">
              A
            </div>
            <h2 className="font-display text-2xl font-semibold text-white mb-2">
              Admin Login
            </h2>
            <p className="text-white/60 text-sm">
              Sign in to manage Ahladha Productions.
            </p>
          </div>

          <Card bordered padding="lg">
            {error && (
              <div className="mb-6 p-4 rounded-lg border border-red/50 bg-red/10 text-red/90 text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <Input
                label="Email Address"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@ahladha.example"
                required
              />
              <Input
                label="Password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <Button type="submit" isLoading={loading} className="w-full bg-gold text-ink hover:bg-white">
                Sign In
              </Button>
            </form>
            <p className="text-center text-xs text-white/50 mt-6">
              Development placeholder — configure Supabase auth to enable real login.
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
