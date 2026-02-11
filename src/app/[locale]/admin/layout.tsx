'use client';

import {Link, usePathname} from '@/i18n/routing';
import {cn} from '@/lib/utils';
import {ChevronLeft, Coffee, LayoutDashboard, LogOut, Settings, ShoppingBag} from 'lucide-react';
import {signOut} from 'next-auth/react';
import {useTranslations} from 'next-intl';
import React from 'react';

export default function AdminLayout({children}: {children: React.ReactNode;}) {
  const pathname = usePathname();
  const t = useTranslations('Admin');

  if (pathname.includes('/admin/login')) {
    return <main className="min-h-screen bg-coffee-background">{children}</main>;
  }

  const navItems = [
    {label: t('dashboard'), href: '/admin', icon: LayoutDashboard},
    {label: t('products'), href: '/admin/products', icon: Coffee},
    {label: t('categories'), href: '/admin/categories', icon: Coffee},
    {label: t('orders'), href: '/admin/orders', icon: ShoppingBag},
    {label: t('settings'), href: '/admin/settings', icon: Settings},
  ];

  return (
    <div className="flex min-h-screen bg-coffee-background font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-coffee-card border-r border-stone-700/30 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-coffee-purple rounded-md flex items-center justify-center text-white font-baloo font-bold">
            AD
          </div>
          <span className="font-baloo font-bold text-coffee-title text-lg tracking-tight">Admin CMS</span>
        </div>

        <nav className="flex-1 px-4 py-4 flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-md transition-all text-sm font-medium",
                  isActive
                    ? "bg-coffee-purple text-white"
                    : "text-coffee-text hover:bg-coffee-input/10 hover:text-coffee-title"
                )}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-stone-700/30">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-md text-coffee-label hover:text-coffee-title transition-all text-sm font-medium"
          >
            <ChevronLeft size={18} />
            {t('backToSite')}
          </Link>
          <button
            onClick={() => signOut({callbackUrl: '/'})}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-red-400 hover:bg-red-900/10 transition-all text-sm font-medium mt-1"
          >
            <LogOut size={18} />
            {t('logout')}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-8">
        {children}
      </main>
    </div>
  );
}
