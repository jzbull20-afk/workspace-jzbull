'use client';

import React from 'react';
import { useAppStore } from '@/store';
import { HomeTab } from '@/components/okume/HomeTab';
import { ClientsTab } from '@/components/okume/ClientsTab';
import { AgendaTab } from '@/components/okume/AgendaTab';
import { WorkspaceTab } from '@/components/okume/WorkspaceTab';
import { SettingsTab } from '@/components/okume/SettingsTab';
import { AuthScreen } from '@/components/okume/AuthScreen';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  Users, 
  Calendar, 
  FolderOpen, 
  Settings, 
  Menu,
  X,
  LogOut,
  Camera
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const tabs = [
  { id: 'inicio' as const, label: 'Inicio', icon: Home },
  { id: 'clientes' as const, label: 'Clientes', icon: Users },
  { id: 'agenda' as const, label: 'Agenda', icon: Calendar },
  { id: 'workspace' as const, label: 'Workspace', icon: FolderOpen },
  { id: 'ajustes' as const, label: 'Ajustes', icon: Settings },
];

// Hydration-safe mounted check
function useMounted() {
  const [mounted, setMounted] = React.useState(false);
  
  React.useEffect(() => {
    setMounted(true);
  }, []);
  
  return mounted;
}

export function OkumeApp() {
  const { user, isAuthenticated, activeTab, setActiveTab, logout, isMenuOpen, toggleMenu } = useAppStore();
  const mounted = useMounted();
  
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <Camera className="w-12 h-12 text-white/50" />
          <span className="text-white/50 text-lg">Cargando...</span>
        </div>
      </div>
    );
  }
  
  if (!isAuthenticated || !user) {
    return <AuthScreen />;
  }
  
  const renderTab = () => {
    switch (activeTab) {
      case 'inicio':
        return <HomeTab />;
      case 'clientes':
        return <ClientsTab />;
      case 'agenda':
        return <AgendaTab />;
      case 'workspace':
        return <WorkspaceTab />;
      case 'ajustes':
        return <SettingsTab />;
      default:
        return <HomeTab />;
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo & Business Name */}
          <div className="flex items-center gap-3">
            {user.logoUrl ? (
              <img 
                src={user.logoUrl} 
                alt={user.businessName || 'Logo'} 
                className="h-10 w-10 object-contain rounded-lg"
              />
            ) : (
              <div 
                className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: user.primaryColor }}
              >
                {user.businessName?.[0] || user.name?.[0] || 'O'}
              </div>
            )}
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-white">
                {user.businessName || 'Okume VZ'}
              </h1>
              <p className="text-xs text-white/50">Panel de Control</p>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-white/70 hover:text-white"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant="ghost"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "text-sm gap-2 px-4 py-2 rounded-lg transition-all duration-200",
                  activeTab === tab.id
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </Button>
            ))}
          </nav>
          
          {/* User Menu */}
          <div className="hidden lg:flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                logout();
                toast.success('Sesión cerrada');
              }}
              className="text-white/60 hover:text-white gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Salir</span>
            </Button>
          </div>
        </div>
      </header>
      
      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-xl pt-20">
          <nav className="flex flex-col gap-2 p-4">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant="ghost"
                onClick={() => {
                  setActiveTab(tab.id);
                  toggleMenu();
                }}
                className={cn(
                  "text-lg gap-3 px-6 py-4 justify-start rounded-xl transition-all duration-200",
                  activeTab === tab.id
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </Button>
            ))}
            <div className="border-t border-white/10 my-4" />
            <Button
              variant="ghost"
              onClick={() => {
                logout();
                toast.success('Sesión cerrada');
              }}
              className="text-red-400 hover:text-red-300 gap-3 px-6 py-4 justify-start"
            >
              <LogOut className="w-5 h-5" />
              Cerrar Sesión
            </Button>
          </nav>
        </div>
      )}
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {renderTab()}
      </main>
      
      {/* Bottom Navigation (Mobile) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-zinc-950/90 backdrop-blur-xl">
        <div className="flex items-center justify-around py-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200",
                activeTab === tab.id
                  ? "text-white scale-105"
                  : "text-white/50"
              )}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-xs">{tab.label}</span>
              {activeTab === tab.id && (
                <div 
                  className="w-1 h-1 rounded-full mt-1"
                  style={{ backgroundColor: user.primaryColor }}
                />
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
