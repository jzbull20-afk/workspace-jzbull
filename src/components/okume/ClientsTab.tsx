'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Search, 
  Plus, 
  User, 
  Phone, 
  Mail, 
  MapPin,
  Calendar,
  Euro,
  TrendingUp,
  TrendingDown,
  ChevronDown,
  ChevronUp,
  Edit,
  Trash2,
  MoreVertical,
  Users,
  Clock,
  BarChart3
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

// Demo clients data
const DEMO_CLIENTS = [
  { id: '1', name: 'María García', email: 'maria@email.com', phone: '+34 612 345 678', tags: ['Boda', 'VIP'], lastSession: '15 Mar 2025', totalSpent: 1450, location: 'Madrid' },
  { id: '2', name: 'Tech Startup SL', email: 'contact@techstartup.com', phone: '+34 912 345 678', tags: ['Corporativo'], lastSession: '10 Mar 2025', totalSpent: 890, location: 'Barcelona' },
  { id: '3', name: 'Familia Hernández', email: 'hernandez@email.com', phone: '+34 623 456 789', tags: ['Familiar'], lastSession: '8 Mar 2025', totalSpent: 320, location: 'Valencia' },
  { id: '4', name: 'Carlos Rodríguez', email: 'carlos@email.com', phone: '+34 634 567 890', tags: ['Retrato', 'Recurrente'], lastSession: '3 Mar 2025', totalSpent: 580, location: 'Madrid' },
  { id: '5', name: 'Ana Martínez', email: 'ana@email.com', phone: '+34 645 678 901', tags: ['Newborn'], lastSession: '28 Feb 2025', totalSpent: 450, location: 'Sevilla' },
];

// Demo statistics
const DEMO_STATS = {
  currentMonth: {
    monthYear: 'Marzo 2025',
    totalEarnings: 2450,
    totalHours: 32,
    sessionsCount: 12,
  },
  lastMonth: {
    totalEarnings: 2080,
    totalHours: 28,
    sessionsCount: 10,
  },
  topClients: [
    { name: 'María García', total: 1450, sessions: 4 },
    { name: 'Tech Startup SL', total: 890, sessions: 2 },
    { name: 'Carlos Rodríguez', total: 580, sessions: 3 },
  ],
  serviceBreakdown: [
    { type: 'Bodas', count: 4, total: 1200, percentage: 49 },
    { type: 'Corporativo', count: 3, total: 750, percentage: 31 },
    { type: 'Familiar', count: 3, total: 350, percentage: 14 },
    { type: 'Retrato', count: 2, total: 150, percentage: 6 },
  ],
};

export function ClientsTab() {
  const { user } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [clients, setClients] = useState(DEMO_CLIENTS);
  const [showStats, setShowStats] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<any>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    tags: '',
    notes: '',
  });
  
  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Calculate percentage changes
  const earningsChange = ((DEMO_STATS.currentMonth.totalEarnings - DEMO_STATS.lastMonth.totalEarnings) / DEMO_STATS.lastMonth.totalEarnings * 100).toFixed(0);
  const hoursChange = ((DEMO_STATS.currentMonth.totalHours - DEMO_STATS.lastMonth.totalHours) / DEMO_STATS.lastMonth.totalHours * 100).toFixed(0);
  const sessionsChange = ((DEMO_STATS.currentMonth.sessionsCount - DEMO_STATS.lastMonth.sessionsCount) / DEMO_STATS.lastMonth.sessionsCount * 100).toFixed(0);
  
  const handleAddClient = () => {
    if (!formData.name.trim()) {
      toast.error('El nombre es obligatorio');
      return;
    }
    
    const newClient = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      location: formData.location,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      lastSession: 'Nuevo',
      totalSpent: 0,
    };
    
    setClients([newClient, ...clients]);
    setIsAddModalOpen(false);
    setFormData({ name: '', email: '', phone: '', location: '', tags: '', notes: '' });
    toast.success('Cliente añadido');
  };
  
  const handleEditClient = () => {
    if (!editingClient) return;
    
    setClients(clients.map(c => 
      c.id === editingClient.id 
        ? { ...c, ...formData, tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean) }
        : c
    ));
    setIsAddModalOpen(false);
    setEditingClient(null);
    setFormData({ name: '', email: '', phone: '', location: '', tags: '', notes: '' });
    toast.success('Cliente actualizado');
  };
  
  const handleDeleteClient = (id: string) => {
    setClients(clients.filter(c => c.id !== id));
    toast.success('Cliente eliminado');
  };
  
  const openEditModal = (client: any) => {
    setEditingClient(client);
    setFormData({
      name: client.name,
      email: client.email || '',
      phone: client.phone || '',
      location: client.location || '',
      tags: client.tags?.join(', ') || '',
      notes: '',
    });
    setIsAddModalOpen(true);
  };
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Clientes</h1>
          <p className="text-white/50 text-sm mt-1">Gestiona tu base de datos de clientes</p>
        </div>
        
        <Button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-white text-zinc-900 hover:bg-white/90 gap-2"
        >
          <Plus className="w-4 h-4" />
          Nuevo Cliente
        </Button>
      </div>
      
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
        <Input
          placeholder="Buscar clientes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-zinc-900/50 border-white/10 text-white placeholder:text-white/30 focus:border-white/30"
        />
      </div>
      
      {/* Clients List */}
      <div className="space-y-3">
        {filteredClients.map((client) => (
          <Card 
            key={client.id} 
            className="bg-zinc-900/50 border-white/10 hover:border-white/20 transition-all"
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold"
                    style={{ backgroundColor: user?.primaryColor || '#1F4E79' }}
                  >
                    {client.name[0]}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-white font-medium">{client.name}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {client.tags?.map((tag: string) => (
                        <Badge key={tag} variant="secondary" className="bg-white/10 text-white/70 text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex flex-wrap gap-4 mt-3 text-sm text-white/50">
                      {client.email && (
                        <span className="flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5" />
                          {client.email}
                        </span>
                      )}
                      {client.phone && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5" />
                          {client.phone}
                        </span>
                      )}
                      {client.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {client.location}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <p className="text-white font-semibold">€{client.totalSpent.toLocaleString()}</p>
                    <p className="text-white/50 text-xs">Último: {client.lastSession}</p>
                  </div>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="text-white/50 hover:text-white">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-zinc-900 border-white/10">
                      <DropdownMenuItem onClick={() => openEditModal(client)} className="text-white/70 hover:text-white hover:bg-white/10">
                        <Edit className="w-4 h-4 mr-2" />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDeleteClient(client.id)} className="text-red-400 hover:text-red-300 hover:bg-white/10">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredClients.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/50">No se encontraron clientes</p>
          </div>
        )}
      </div>
      
      {/* Stats Toggle */}
      <div 
        className="flex items-center justify-center gap-2 py-4 cursor-pointer"
        onClick={() => setShowStats(!showStats)}
      >
        <span className="text-white/50 text-sm">Estadísticas</span>
        {showStats ? <ChevronUp className="w-4 h-4 text-white/50" /> : <ChevronDown className="w-4 h-4 text-white/50" />}
      </div>
      
      {/* Statistics Section */}
      {showStats && (
        <div ref={statsRef} className="space-y-6 animate-in fade-in duration-300">
          {/* Month Selector */}
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-white/50" />
              {DEMO_STATS.currentMonth.monthYear}
            </h2>
            <Button variant="outline" size="sm" className="border-white/10 text-white/70">
              Ver Todo
            </Button>
          </div>
          
          {/* Main Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="bg-zinc-900/50 border-white/10">
              <CardContent className="p-4 text-center">
                <p className="text-white/50 text-xs uppercase tracking-wide mb-2">Ingresos</p>
                <p className="text-3xl font-bold text-white">€{DEMO_STATS.currentMonth.totalEarnings.toLocaleString()}</p>
                <div className={cn(
                  "flex items-center justify-center gap-1 mt-2 text-sm",
                  parseInt(earningsChange) >= 0 ? "text-green-400" : "text-red-400"
                )}>
                  {parseInt(earningsChange) >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span>{earningsChange}% vs mes anterior</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-zinc-900/50 border-white/10">
              <CardContent className="p-4 text-center">
                <p className="text-white/50 text-xs uppercase tracking-wide mb-2">Horas</p>
                <p className="text-3xl font-bold text-white">{DEMO_STATS.currentMonth.totalHours}h</p>
                <div className={cn(
                  "flex items-center justify-center gap-1 mt-2 text-sm",
                  parseInt(hoursChange) >= 0 ? "text-green-400" : "text-red-400"
                )}>
                  {parseInt(hoursChange) >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span>{hoursChange}% vs mes anterior</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-zinc-900/50 border-white/10">
              <CardContent className="p-4 text-center">
                <p className="text-white/50 text-xs uppercase tracking-wide mb-2">Sesiones</p>
                <p className="text-3xl font-bold text-white">{DEMO_STATS.currentMonth.sessionsCount}</p>
                <div className={cn(
                  "flex items-center justify-center gap-1 mt-2 text-sm",
                  parseInt(sessionsChange) >= 0 ? "text-green-400" : "text-red-400"
                )}>
                  {parseInt(sessionsChange) >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span>{sessionsChange}% vs mes anterior</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Top Clients */}
          <Card className="bg-zinc-900/50 border-white/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-white text-lg">Top Clientes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {DEMO_STATS.topClients.map((client, index) => (
                  <div key={client.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/70">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-white">{client.name}</p>
                        <p className="text-white/50 text-xs">{client.sessions} sesiones</p>
                      </div>
                    </div>
                    <span className="text-white font-semibold">€{client.total.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* Service Breakdown */}
          <Card className="bg-zinc-900/50 border-white/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-white text-lg">Por Tipo de Servicio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {DEMO_STATS.serviceBreakdown.map((service) => (
                  <div key={service.type}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white">{service.type}</span>
                      <span className="text-white/70">€{service.total.toLocaleString()}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-500"
                        style={{ 
                          width: `${service.percentage}%`,
                          backgroundColor: user?.primaryColor || '#1F4E79'
                        }}
                      />
                    </div>
                    <p className="text-white/50 text-xs mt-1">{service.count} sesiones</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* Hourly Rate */}
          <Card className="bg-zinc-900/50 border-white/10">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/50 text-sm">Tarifa por hora promedio</p>
                  <p className="text-2xl font-bold text-white">
                    €{(DEMO_STATS.currentMonth.totalEarnings / DEMO_STATS.currentMonth.totalHours).toFixed(2)}/h
                  </p>
                </div>
                <Clock className="w-10 h-10 text-white/20" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      
      {/* Add/Edit Client Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={(open) => {
        setIsAddModalOpen(open);
        if (!open) {
          setEditingClient(null);
          setFormData({ name: '', email: '', phone: '', location: '', tags: '', notes: '' });
        }
      }}>
        <DialogContent className="bg-zinc-900 border-white/10 text-white max-w-md">
          <DialogHeader>
            <DialogTitle>{editingClient ? 'Editar Cliente' : 'Nuevo Cliente'}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white/70">Nombre *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Nombre del cliente"
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white/70">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="cliente@email.com"
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-white/70">Teléfono</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+34 612 345 678"
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="location" className="text-white/70">Ubicación</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Ciudad"
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="tags" className="text-white/70">Etiquetas (separadas por coma)</Label>
              <Input
                id="tags"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="Boda, VIP, Corporativo"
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
                setEditingClient(null);
              }}
              className="border-white/10 text-white hover:bg-white/10"
            >
              Cancelar
            </Button>
            <Button 
              onClick={editingClient ? handleEditClient : handleAddClient}
              className="bg-white text-zinc-900 hover:bg-white/90"
            >
              {editingClient ? 'Guardar' : 'Añadir'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
