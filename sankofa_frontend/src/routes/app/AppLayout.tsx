import { Link, Outlet, useNavigate } from 'react-router-dom';
import { LifeBuoyIcon, ChevronLeftIcon } from 'lucide-react';
import ThemeToggle from '../../components/ThemeToggle';
import AppNav from '../../components/AppNav';
import { useAuth } from '../../contexts/AuthContext';

const AppLayout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100/80 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link to="/app/home" className="flex items-center gap-3 text-primary">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-sm font-semibold text-primary-foreground">SF</span>
            <div className="leading-tight">
              <p className="text-sm font-semibold sm:text-base">Sankofa</p>
              <p className="text-xs font-normal text-slate-500 dark:text-slate-400">{user?.fullName || 'Member'}</p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to="/app/support"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 md:hidden"
              aria-label="Support"
            >
              <LifeBuoyIcon size={18} />
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => navigate('/')}
              className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 md:inline-flex"
            >
              <ChevronLeftIcon size={14} />
              Back to landing
            </button>
          </div>
        </div>

        <div className="mx-auto hidden max-w-6xl px-4 pb-3 md:block">
          <AppNav />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-6 pb-28 md:py-10 md:pb-10">
        <Outlet />
      </main>

      <AppNav />
    </div>
  );
};

export default AppLayout;
