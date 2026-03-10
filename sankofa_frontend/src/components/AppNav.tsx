import { NavLink } from 'react-router-dom';
import { BellIcon, HomeIcon, LayersIcon, PiggyBankIcon, ReceiptIcon, UserIcon } from 'lucide-react';

const navItems = [
  { to: '/app/home', label: 'Home', icon: HomeIcon },
  { to: '/app/groups', label: 'Groups', icon: LayersIcon },
  { to: '/app/savings', label: 'Savings', icon: PiggyBankIcon },
  { to: '/app/transactions', label: 'Activity', icon: ReceiptIcon },
  { to: '/app/notifications', label: 'Alerts', icon: BellIcon },
  { to: '/app/profile', label: 'Profile', icon: UserIcon }
];

const AppNav = () => {
  return (
    <>
      <nav className="hidden items-center gap-2 md:flex">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                  : 'bg-white/70 text-slate-600 hover:bg-white hover:text-primary dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-800'
              }`
            }
          >
            <item.icon size={16} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/80 bg-white/95 px-2 pb-[calc(0.35rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-6 gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center rounded-xl px-1 py-2 text-[11px] font-medium transition ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                }`
              }
            >
              <item.icon size={18} />
              <span className="mt-1 leading-none">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
};

export default AppNav;
