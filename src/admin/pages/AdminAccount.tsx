import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, LogOut, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Input } from '@/components/ui/Input';
import { AdminLayout } from '@/admin/layout/AdminLayout';
import { getSupabaseClientSafe } from '@/lib/supabase';

export default function AdminAccount() {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useState(() => {
    const supabase = getSupabaseClientSafe();
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      if (user) {
        setEmail(user.email || '');
        setFullName(user.user_metadata?.full_name || '');
      }
    });
  });

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const supabase = getSupabaseClientSafe();
      if (!supabase) throw new Error('Supabase not configured');
      const { error } = await supabase.auth.updateUser({
        data: { full_name: fullName },
        email,
      });
      if (error) throw error;
      setMessage('Profile updated successfully.');
    } catch (err: any) {
      setMessage(err.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const supabase = getSupabaseClientSafe();
      if (!supabase) throw new Error('Supabase not configured');
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      setMessage('Password reset successfully.');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err: any) {
      setMessage(err.message || 'Reset failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    const supabase = getSupabaseClientSafe();
    if (supabase) await supabase.auth.signOut();
    navigate('/admin/login');
  };

  return (
    <AdminLayout>
      <Container>
        <div className="mb-10">
          <span className="text-[0.85rem] font-body font-medium text-gold uppercase tracking-wider">
            Account Management
          </span>
          <h1 className="font-display text-2xl font-semibold text-white mb-2">
            Admin Account
          </h1>
          <p className="text-white/60 text-sm">
            Manage your admin profile, password and session.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Profile */}
          <div className="bg-charcoal/30 rounded-xl border border-white/10 p-8">
            <h3 className="text-white font-body font-medium mb-6">Profile</h3>
            <form onSubmit={handleUpdateProfile} className="space-y-5" noValidate>
              <Input
                label="Email Address"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Input
                label="Full Name"
                name="full_name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <Button type="submit" isLoading={loading} className="w-full bg-gold text-ink hover:bg-white">
                <Save className="w-4 h-4 mr-2" /> Update Profile
              </Button>
            </form>
          </div>

          {/* Password */}
          <div className="bg-charcoal/30 rounded-xl border border-white/10 p-8">
            <h3 className="text-white font-body font-medium mb-6">Password Reset</h3>
            <p className="text-white/60 text-sm mb-6">
              Change your admin login password. Supabase handles secure storage.
            </p>
            <form onSubmit={handleResetPassword} className="space-y-4" noValidate>
              <Input
                label="Current Password"
                name="current_password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
              <Input
                label="New Password"
                name="new_password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={8}
              />
              <Button type="submit" isLoading={loading} className="w-full bg-gold text-ink hover:bg-white">
                <Lock className="w-4 h-4 mr-2" /> Reset Password
              </Button>
            </form>
          </div>
        </div>

        {message && (
          <div className="mt-8 p-4 rounded-lg border border-emerald/30 bg-emerald/10 text-emerald-200 text-sm">
            {message}
          </div>
        )}

        <div className="mt-12 p-8 rounded-xl border border-white/10 bg-charcoal/30 text-center">
          <h3 className="text-white font-body font-medium mb-4">Session</h3>
          <p className="text-white/60 text-sm mb-6">
            Sign out to end your admin session. You'll need to log in again to access the CMS.
          </p>
          <Button onClick={handleLogout} className="w-full text-red-300 hover:text-red-200 border border-red/50 hover:bg-red/10">
            <LogOut className="w-4 h-4 mr-2" /> Sign Out
          </Button>
        </div>
      </Container>
    </AdminLayout>
  );
}
