'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Play, 
  Pause, 
  Square, 
  ChevronRight, 
  ChevronLeft,
  Clock,
  Euro,
  Calendar,
  Camera,
  TrendingUp,
  Mic,
  Sparkles
} from 'lucide-react';
import { useAppStore } from '@/store';
import { useTimer } from '@/hooks/use-api';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// Demo photos for the carousel
const DEMO_PHOTOS = [
  { id: '1', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800', caption: 'Boda García-Cruz', date: '15 Mar 2025' },
  { id: '2', url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800', caption: 'Retrato Profesional', date: '12 Mar 2025' },
  { id: '3', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800', caption: 'Boda Martínez', date: '8 Mar 2025' },
  { id: '4', url: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=800', caption: 'Corporativo TechStart', date: '3 Mar 2025' },
  { id: '5', url: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800', caption: 'Familia Rodríguez', date: '28 Feb 2025' },
];

export function HomeTab() {
  const { user } = useAppStore();
  const { isRunning, seconds, start, pause, stop, formattedTime } = useTimer();
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [showVoiceInput, setShowVoiceInput] = useState(false);
  
  // Quick stats (demo data)
  const stats = {
    monthSessions: 12,
    monthHours: 18.5,
    monthEarnings: 2450,
    upcomingToday: 1,
  };
  
  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlay || DEMO_PHOTOS.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % DEMO_PHOTOS.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isAutoPlay]);
  
  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev + 1) % DEMO_PHOTOS.length);
  };
  
  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev - 1 + DEMO_PHOTOS.length) % DEMO_PHOTOS.length);
  };
  
  const handleStopTimer = async () => {
    const duration = stop();
    const minutes = Math.floor(duration / 60);
    toast.success(`Sesión completada: ${minutes} minutos`);
  };
  
  return (
    <div className="space-y-6 pb-24 lg:pb-6">
      {/* Photo Carousel */}
      <section>
        <div className="relative overflow-hidden rounded-2xl bg-zinc-900/50 border border-white/10">
          {/* Main Photo */}
          <div 
            className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden"
            onTouchStart={(e) => {
              const touch = e.touches[0];
              (e.target as any).startX = touch.clientX;
            }}
            onTouchEnd={(e) => {
              const touch = e.changedTouches[0];
              const startX = (e.target as any).startX || 0;
              const diff = touch.clientX - startX;
              if (Math.abs(diff) > 50) {
                if (diff > 0) prevPhoto();
                else nextPhoto();
              }
            }}
          >
            {DEMO_PHOTOS.map((photo, index) => (
              <div
                key={photo.id}
                className={cn(
                  "absolute inset-0 transition-all duration-700 ease-out",
                  index === currentPhotoIndex 
                    ? "opacity-100 scale-100" 
                    : "opacity-0 scale-105"
                )}
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
              </div>
            ))}
            
            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
              <p className="text-white font-medium text-lg">{DEMO_PHOTOS[currentPhotoIndex].caption}</p>
              <p className="text-white/60 text-sm">{DEMO_PHOTOS[currentPhotoIndex].date}</p>
            </div>
            
            {/* Navigation Arrows */}
            <button
              onClick={prevPhoto}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextPhoto}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          {/* Indicators */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
            {DEMO_PHOTOS.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPhotoIndex(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  index === currentPhotoIndex 
                    ? "w-6 bg-white" 
                    : "bg-white/40 hover:bg-white/60"
                )}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Quick Stats */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card className="bg-zinc-900/50 border-white/10 hover:border-white/20 transition-all">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/20">
                <Camera className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stats.monthSessions}</p>
                <p className="text-xs text-white/50">Sesiones</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-zinc-900/50 border-white/10 hover:border-white/20 transition-all">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/20">
                <Clock className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stats.monthHours}h</p>
                <p className="text-xs text-white/50">Este mes</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-zinc-900/50 border-white/10 hover:border-white/20 transition-all">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/20">
                <Euro className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">€{stats.monthEarnings.toLocaleString()}</p>
                <p className="text-xs text-white/50">Ingresos</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-zinc-900/50 border-white/10 hover:border-white/20 transition-all">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-500/20">
                <TrendingUp className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">+18%</p>
                <p className="text-xs text-white/50">vs Febrero</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
      
      {/* Today's Schedule & Timer */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Next Session */}
        <Card className="bg-zinc-900/50 border-white/10">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-white/50" />
                Próxima Cita
              </h3>
              <Badge variant="outline" className="border-green-500/50 text-green-400">
                Hoy
              </Badge>
            </div>
            
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="text-white font-medium">Familia Hernández</p>
                <p className="text-white/60 text-sm mt-1">17:00 - Parque Central</p>
                <div className="flex items-center gap-2 mt-3">
                  <Badge variant="secondary" className="bg-white/10">Familiar</Badge>
                  <span className="text-white/50 text-sm">~1.5h</span>
                </div>
              </div>
              
              <Button 
                className="w-full bg-white text-zinc-900 hover:bg-white/90"
                onClick={() => toast.info('Navega a la Agenda para más detalles')}
              >
                Ver Detalles
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Session Timer */}
        <Card className="bg-zinc-900/50 border-white/10">
          <CardContent className="p-4">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-white/50" />
              Cronómetro de Sesión
            </h3>
            
            <div className="flex flex-col items-center py-6">
              <div 
                className="text-6xl font-mono font-bold text-white mb-6"
                style={{ color: isRunning ? user?.primaryColor : 'inherit' }}
              >
                {formattedTime}
              </div>
              
              <div className="flex gap-3">
                {!isRunning ? (
                  <Button 
                    size="lg"
                    onClick={start}
                    className="bg-green-600 hover:bg-green-700 text-white gap-2"
                  >
                    <Play className="w-5 h-5" />
                    Iniciar
                  </Button>
                ) : (
                  <>
                    <Button 
                      size="lg"
                      variant="outline"
                      onClick={pause}
                      className="border-white/20 text-white hover:bg-white/10 gap-2"
                    >
                      <Pause className="w-5 h-5" />
                      Pausar
                    </Button>
                    <Button 
                      size="lg"
                      onClick={handleStopTimer}
                      className="bg-red-600 hover:bg-red-700 text-white gap-2"
                    >
                      <Square className="w-5 h-5" />
                      Terminar
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Voice Input Button */}
      <div className="fixed bottom-24 lg:bottom-8 right-4 z-40">
        <Button
          size="lg"
          className="w-14 h-14 rounded-full shadow-2xl bg-gradient-to-br from-violet-600 to-purple-700 hover:from-violet-500 hover:to-purple-600 text-white"
          onClick={() => toast.info('🎤 Función de voz disponible próximamente')}
        >
          <Mic className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}
