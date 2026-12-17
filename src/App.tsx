import { lazy, useEffect, useState, type ReactElement } from 'react';
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { getSupabaseClientSafe } from './lib/supabase';
import { Layout } from './components/layout/Layout';
import { AdminLayout } from './admin/layout/AdminLayout';

// Lazy-loaded page components
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Contact = lazy(() => import('./pages/Contact'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Privacy = lazy(() => import('./pages/Privacy'));

// Admin pages
const AdminLogin = lazy(() => import('./admin/pages/AdminLogin'));
const AdminDashboard = lazy(() => import('./admin/pages/AdminDashboard'));
const AdminPortfolio = lazy(() => import('./admin/pages/AdminPortfolio'));
const AdminMedia = lazy(() => import('./admin/pages/AdminMedia'));
const AdminServices = lazy(() => import('./admin/pages/AdminServices'));
const AdminPricing = lazy(() => import('./admin/pages/AdminPricing'));
const AdminContent = lazy(() => import('./admin/pages/AdminContent'));
const AdminFAQ = lazy(() => import('./admin/pages/AdminFAQ'));
const AdminTestimonials = lazy(() => import('./admin/pages/AdminTestimonials'));
const AdminEnquiries = lazy(() => import('./admin/pages/AdminEnquiries'));
const AdminAccount = lazy(() => import('./admin/pages/AdminAccount'));

function ProtectedRoute({ children }: { children: ReactElement }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthed, setIsAuthed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let mounted = true;
    const supabase = getSupabaseClientSafe();
    if (!supabase) {
      setIsLoading(false);
      setIsAuthed(false);
      return;
    }

    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (mounted) {
        setIsAuthed(!!data.session);
        setIsLoading(false);
      }
    };

    checkSession();

    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (mounted) {
        setIsAuthed(event === 'SIGNED_IN');
        if (event === 'SIGNED_OUT') {
          navigate('/admin/login', { replace: true });
        }
      }
    });

    return () => {
      mounted = false;
      sub?.subscription?.unsubscribe();
    };
  }, [navigate]);

  if (isLoading) return null;

  if (!isAuthed) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return children;
}

export default function App() {
  const supabase = getSupabaseClientSafe();

  // If env vars aren't configured yet, allow rendering so the site can be
  // reviewed in placeholder mode. Auth simply won't function until configured.
  if (!supabase) {
    console.warn(
      '[Ahladha] Supabase env vars not configured. Auth and database features are disabled.',
    );
  }

  return (
    <Routes>
      {/* Public */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:slug" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy" element={<Privacy />} />
      </Route>

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="portfolio" element={<AdminPortfolio />} />
        <Route path="media" element={<AdminMedia />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="pricing" element={<AdminPricing />} />
        <Route path="content" element={<AdminContent />} />
        <Route path="faq" element={<AdminFAQ />} />
        <Route path="testimonials" element={<AdminTestimonials />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="account" element={<AdminAccount />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
