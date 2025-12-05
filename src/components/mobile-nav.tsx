'use client';

import { X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: { name: string; href: string }[];
  user: any;
  onLogout: () => void;
}

export function MobileNav({ isOpen, onClose, navItems, user, onLogout }: MobileNavProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-white md:hidden">
      <div className="flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold text-green-600" onClick={onClose}>
          AgriAssist
        </Link>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-6 w-6" />
          <span className="sr-only">Fermer le menu</span>
        </Button>
      </div>
      
      <nav className="flex flex-col space-y-1 px-4 py-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'rounded-md px-3 py-2 text-base font-medium',
              pathname === item.href 
                ? 'bg-green-50 text-green-600' 
                : 'text-gray-700 hover:bg-gray-50 hover:text-green-600'
            )}
            onClick={onClose}
          >
            {item.name}
          </Link>
        ))}

        {user ? (
          <div className="mt-4 border-t pt-4">
            <Link
              href="/mon-compte"
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600"
              onClick={onClose}
            >
              Mon compte
            </Link>
            <Link
              href="/mes-commandes"
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600"
              onClick={onClose}
            >
              Mes commandes
            </Link>
            {user.role === 'admin' && (
              <Link
                href="/admin"
                className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600"
                onClick={onClose}
              >
                Administration
              </Link>
            )}
            <button
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full text-left rounded-md px-3 py-2 text-base font-medium text-red-600 hover:bg-gray-50"
            >
              Déconnexion
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-2 border-t pt-4">
            <Button 
              variant="outline" 
              className="w-full"
              asChild
              onClick={onClose}
            >
              <Link href="/login">Connexion</Link>
            </Button>
            <Button 
              className="w-full"
              asChild
              onClick={onClose}
            >
              <Link href="/signup">S'inscrire</Link>
            </Button>
          </div>
        )}
      </nav>
    </div>
  );
}
