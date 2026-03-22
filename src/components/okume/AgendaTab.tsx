'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Clock,
  MapPin,
  User,
  Euro,
  Calendar as CalendarIcon,
  CheckCircle,
  XCircle,
  AlertCircle,
  MoreVertical,
  Edit,
  Trash2
} from 'lucide-react';
import { useAppStore } from '@/store';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { format, addMonths, subMonths, isSameDay, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday } from 'date-fns';
import { es } from 'date-fns/locale';

// Demo sessions
const DEMO_SESSIONS = [
  { id: '1', clientId: '1', title: 'Boda García-Cruz', date: new Date(2025, 2, 15), time: '16:00', duration: 180, location: 'Iglesia San Juan, Madrid', type: 'Boda', price: 450, status: 'completed', clientName: 'María García' },
  { id: '2', clientId: '2', title: 'Corporativo TechStartup', date: new Date(2025, 2, 20), time: '10:00', duration: 90, location: 'Oficinas TechStartup', type: 'Corporativo', price: 200, status: 'scheduled', clientName: 'Tech Startup SL' },
  { id: '3', clientId: '3', title: 'Familia Hernández', date: new Date(2025, 2, 20), time: '17:00', duration: 90, location: 'Parque Central', type: 'Familiar', price: 150, status: 'scheduled', clientName: 'Familia Hernández' },
  { id: '4', clientId: '4', title: 'Retrato Profesional', date: new Date(2025, 2, 22), time: '11:00', duration: 60, location: 'Estudio', type: 'Retrato', price: 80, status: 'scheduled', clientName: 'Carlos Rodríguez' },
  { id: '5', clientId: '5', title: 'Newborn Ana', date: new Date(2025, 2, 25), time: '15:00', duration: 120, location: 'Domicilio cliente', type: 'Newborn', price: 180, status: 'pending', clientName: 'Ana Martínez' },
];

const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
  '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
];

const DURATION_OPTIONS = [
  { value: '30', label: '30 minutos' },
  { value: '60', label: '1 hora' },
  { value: '90', label: '1.5 horas' },
  { value: '120', label: '2 horas' },
  { value: '180', label: '3 horas' },
  { value: '240', label: '4 horas' },
];

const STATUS_CONFIG = {
  scheduled: { label: 'Programada', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  completed: { label: 'Completada', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  pending: { label: 'Pendiente', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  cancelled: { label: 'Cancelada', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
};

const SERVICE_TYPES = ['Boda', 'Corporativo', 'Familiar', 'Newborn', 'Retrato', 'Producto', 'Evento', 'Otro'];

export function AgendaTab() {
  const { user } = useAppStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [sessions, setSessions] = useState(DEMO_SESSIONS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSession, setEditingSession] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'month' | 'day'>('month');
  
  const [formData, setFormData] = useState({
    title: '',
    clientId: '',
    date: '',
    time: '10:00',
    duration: '60',
    location: '',
    type: 'Corporativo',
    price: '',
    notes: '',
  });
  
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  // Get sessions for selected date
  const selectedDateSessions = selectedDate 
    ? sessions.filter(s => isSameDay(s.date, selectedDate))
    : [];
  
  // Get sessions for a specific day
  const getSessionsForDay = (day: Date) => {
    return sessions.filter(s => isSameDay(s.date, day));
  };
  
  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  
  const handleAddSession = () => {
    if (!formData.title || !formData.date || !formData.time) {
      toast.error('Completa los campos obligatorios');
      return;
    }
    
    const newSession = {
      id: Date.now().toString(),
      clientId: '0',
      title: formData.title,
      date: new Date(formData.date + 'T' + formData.time),
      time: formData.time,
      duration: parseInt(formData.duration),
      location: formData.location,
      type: formData.type,
      price: parseFloat(formData.price) || 0,
      status: 'scheduled',
      clientName: 'Cliente',
    };
    
    setSessions([...sessions, newSession]);
    setIsAddModalOpen(false);
    resetForm();
    toast.success('Cita añadida');
  };
  
  const handleEditSession = () => {
    if (!editingSession) return;
    
    setSessions(sessions.map(s => 
      s.id === editingSession.id 
        ? { 
            ...s, 
            title: formData.title,
            date: new Date(formData.date + 'T' + formData.time),
            time: formData.time,
            duration: parseInt(formData.duration),
            location: formData.location,
            type: formData.type,
            price: parseFloat(formData.price) || 0,
          }
        : s
    ));
    setIsAddModalOpen(false);
    setEditingSession(null);
    resetForm();
    toast.success('Cita actualizada');
  };
  
  const handleDeleteSession = (id: string) => {
    setSessions(sessions.filter(s => s.id !== id));
    toast.success('Cita eliminada');
  };
  
  const openEditModal = (session: any) => {
    setEditingSession(session);
    setFormData({
      title: session.title,
      clientId: session.clientId,
      date: format(session.date, 'yyyy-MM-dd'),
      time: session.time,
      duration: session.duration.toString(),
      location: session.location || '',
      type: session.type,
      price: session.price?.toString() || '',
      notes: '',
    });
    setIsAddModalOpen(true);
  };
  
  const resetForm = () => {
    setFormData({
      title: '',
      clientId: '',
      date: selectedDate ? format(selectedDate, 'yyyy-MM-dd') : '',
      time: '10:00',
      duration: '60',
      location: '',
      type: 'Corporativo',
      price: '',
      notes: '',
    });
  };
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'cancelled': return <XCircle className="w-4 h-4 text-red-400" />;
      case 'pending': return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      default: return <Clock className="w-4 h-4 text-blue-400" />;
    }
  };
  
  return (
    <div className="space-y-6 pb-24 lg:pb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Agenda</h1>
          <p className="text-white/50 text-sm mt-1">Gestiona tus citas y sesiones</p>
        </div>
        
        <Button 
          onClick={() => {
            resetForm();
            setIsAddModalOpen(true);
          }}
          className="bg-white text-zinc-900 hover:bg-white/90 gap-2"
        >
          <Plus className="w-4 h-4" />
          Nueva Cita
        </Button>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2 bg-zinc-900/50 border-white/10">
          <CardContent className="p-4">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-4">
              <Button variant="ghost" size="icon" onClick={handlePrevMonth} className="text-white hover:bg-white/10">
                <ChevronLeft className="w-5 h-5" />
              </Button>
              
              <h2 className="text-lg font-semibold text-white">
                {format(currentMonth, 'MMMM yyyy', { locale: es })}
              </h2>
              
              <Button variant="ghost" size="icon" onClick={handleNextMonth} className="text-white hover:bg-white/10">
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
            
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Day Headers */}
              {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
                <div key={day} className="text-center text-white/50 text-xs py-2">
                  {day}
                </div>
              ))}
              
              {/* Empty cells for days before month start */}
              {Array.from({ length: (monthStart.getDay() + 6) % 7 }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              
              {/* Days */}
              {daysInMonth.map(day => {
                const daySessions = getSessionsForDay(day);
                const isSelected = selectedDate && isSameDay(day, selectedDate);
                const isTodayDate = isToday(day);
                
                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => setSelectedDate(day)}
                    className={cn(
                      "aspect-square p-1 rounded-lg transition-all relative",
                      "hover:bg-white/10",
                      isSelected && "bg-white/20 ring-2 ring-white/40",
                      isTodayDate && !isSelected && "bg-white/5",
                      !isSameMonth(day, currentMonth) && "opacity-30"
                    )}
                  >
                    <span className={cn(
                      "text-sm",
                      isSelected ? "text-white font-bold" : "text-white/70"
                    )}>
                      {format(day, 'd')}
                    </span>
                    
                    {daySessions.length > 0 && (
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                        {daySessions.slice(0, 3).map((_, i) => (
                          <div 
                            key={i} 
                            className="w-1 h-1 rounded-full"
                            style={{ backgroundColor: user?.primaryColor || '#1F4E79' }}
                          />
                        ))}
                        {daySessions.length > 3 && (
                          <span className="text-[8px] text-white/50">+{daySessions.length - 3}</span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
        
        {/* Selected Day Sessions */}
        <Card className="bg-zinc-900/50 border-white/10">
          <CardContent className="p-4">
            <h3 className="text-lg font-semibold text-white mb-4">
              {selectedDate ? format(selectedDate, "d 'de' MMMM", { locale: es }) : 'Selecciona un día'}
            </h3>
            
            {selectedDateSessions.length === 0 ? (
              <div className="text-center py-8">
                <CalendarIcon className="w-10 h-10 text-white/20 mx-auto mb-3" />
                <p className="text-white/50 text-sm">Sin citas este día</p>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    resetForm();
                    setIsAddModalOpen(true);
                  }}
                  className="mt-3 border-white/20 text-white hover:bg-white/10"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Añadir
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedDateSessions
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map(session => (
                    <div 
                      key={session.id}
                      className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(session.status)}
                            <span className="text-white font-medium">{session.time}</span>
                            <span className="text-white/50 text-sm">({session.duration} min)</span>
                          </div>
                          <p className="text-white mt-1">{session.title}</p>
                          <div className="flex items-center gap-2 mt-2 text-sm text-white/50">
                            <User className="w-3.5 h-3.5" />
                            {session.clientName}
                          </div>
                          {session.location && (
                            <div className="flex items-center gap-2 mt-1 text-sm text-white/50">
                              <MapPin className="w-3.5 h-3.5" />
                              {session.location}
                            </div>
                          )}
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline" className="border-white/20 text-white/70 text-xs">
                              {session.type}
                            </Badge>
                            {session.price > 0 && (
                              <span className="text-green-400 text-sm font-medium">
                                €{session.price}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-white/50 hover:text-white h-8 w-8">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-zinc-900 border-white/10">
                            <DropdownMenuItem onClick={() => openEditModal(session)} className="text-white/70 hover:text-white hover:bg-white/10">
                              <Edit className="w-4 h-4 mr-2" />
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDeleteSession(session.id)} className="text-red-400 hover:text-red-300 hover:bg-white/10">
                              <Trash2 className="w-4 h-4 mr-2" />
                              Eliminar
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* Add/Edit Session Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={(open) => {
        setIsAddModalOpen(open);
        if (!open) {
          setEditingSession(null);
          resetForm();
        }
      }}>
        <DialogContent className="bg-zinc-900 border-white/10 text-white max-w-md">
          <DialogHeader>
            <DialogTitle>{editingSession ? 'Editar Cita' : 'Nueva Cita'}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-white/70">Título *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Nombre de la sesión"
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date" className="text-white/70">Fecha *</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="bg-zinc-800/50 border-white/10 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="time" className="text-white/70">Hora *</Label>
                <Select value={formData.time} onValueChange={(v) => setFormData({ ...formData, time: v })}>
                  <SelectTrigger className="bg-zinc-800/50 border-white/10 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-white/10">
                    {TIME_SLOTS.map(time => (
                      <SelectItem key={time} value={time} className="text-white hover:bg-white/10">
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration" className="text-white/70">Duración</Label>
                <Select value={formData.duration} onValueChange={(v) => setFormData({ ...formData, duration: v })}>
                  <SelectTrigger className="bg-zinc-800/50 border-white/10 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-white/10">
                    {DURATION_OPTIONS.map(opt => (
                      <SelectItem key={opt.value} value={opt.value} className="text-white hover:bg-white/10">
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="type" className="text-white/70">Tipo</Label>
                <Select value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v })}>
                  <SelectTrigger className="bg-zinc-800/50 border-white/10 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-white/10">
                    {SERVICE_TYPES.map(type => (
                      <SelectItem key={type} value={type} className="text-white hover:bg-white/10">
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="location" className="text-white/70">Ubicación</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Dirección o lugar"
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="price" className="text-white/70">Precio (€)</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-white/70">Notas</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Notas adicionales..."
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30 min-h-[80px]"
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsAddModalOpen(false);
                setEditingSession(null);
              }}
              className="border-white/10 text-white hover:bg-white/10"
            >
              Cancelar
            </Button>
            <Button 
              onClick={editingSession ? handleEditSession : handleAddSession}
              className="bg-white text-zinc-900 hover:bg-white/90"
            >
              {editingSession ? 'Guardar' : 'Crear Cita'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
