'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ClipboardList, MessageSquare, Settings } from 'lucide-react';
import GloveStatus from './GloveStatus';

const navItems = [
  { name: 'Plans', path: '/plans', icon: ClipboardList },
  { name: 'Skelly (Chat Beta)', path: '/skelly', icon: MessageSquare },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card border-b-2 border-border backdrop-blur-sm bg-opacity-95 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-8">
            <Link href="/plans" className="flex items-center space-x-4">
              <img 
                src="/skeleton-logo.svg" 
                alt="Skeleton Logo" 
                className="w-16 h-16 invert"
              />
              <span className="text-3xl font-black tracking-tighter hidden sm:block skeleton-logo-text">SKELETON</span>
            </Link>
            
            <div className="flex space-x-1">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                const Icon = item.icon;
                
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="relative px-4 py-2 rounded flex items-center space-x-2 text-sm font-semibold transition-colors hover:bg-card-hover uppercase tracking-wide"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden md:block">{item.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-accent bg-opacity-20 rounded border-l-2 border-accent"
                        transition={{ type: 'spring', duration: 0.5 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
          
          <GloveStatus />
        </div>
      </div>
    </nav>
  );
}





