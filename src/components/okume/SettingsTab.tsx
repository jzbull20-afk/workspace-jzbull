'use client';

import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { 
  Camera, 
  Upload, 
  Palette, 
  Building2, 
  User, 
  Save,
  Loader2,
  CheckCircle,
  LogOut
} from 'lucide-react';
import { useAppStore } from '@/store';
import { BUSINESS_CONFIGS, BusinessType } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const COLOR_OPTIONS = [
  { value: '#1F4E79', label: 'Azul Oscuro' },
  { value: '#2563EB', label: 'Azul' },
  { value: '#7C3AED', label: 'Violeta' },
  { value: '#DB2777', label: 'Rosa' },
  { value: '#DC2626', label: 'Rojo' },
  { value: '#EA580C', label: 'Naranja' },
  { value: '#CA8A04', label: 'Amarillo' },
  { value: '#16A34A', label: 'Verde' },
  { value: '#0891B2', label: 'Turquesa' },
  { value: '#475569', label: 'Gris' },
  { value: '#171717', label: 'Negro' },
];

export function SettingsTab() {
  const { user, updateBusinessType, updateLogo, updateBusinessName, updatePrimaryColor, logout } = useAppStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Local state for form
  const [businessName, setBusinessName] = useState(user?.businessName || '');
  const [businessType, setBusinessType] = useState<BusinessType>(user?.businessType || 'fotografo');
  const [primaryColor, setPrimaryColor] = useState(user?.primaryColor || '#1F4E79');
  const [logoUrl, setLogoUrl] = useState(user?.logoUrl || '');
  
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validate file
    if (!file.type.includes('image')) {
      toast.error('Por favor, sube una imagen');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      toast.error('La imagen debe ser menor a 5MB');
      return;
    }
    
    setIsUploading(true);
    
    try {
      // Create local URL for preview
      const localUrl = URL.createObjectURL(file);
      setLogoUrl(localUrl);
      updateLogo(localUrl);
      toast.success('Logo actualizado');
    } catch (error) {
      toast.error('Error al subir el logo');
    } finally {
      setIsUploading(false);
    }
  };
  
  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      updateBusinessName(businessName);
      updateBusinessType(businessType);
      updatePrimaryColor(primaryColor);
      
      toast.success('Configuración guardada');
    } catch (error) {
      toast.error('Error al guardar');
    } finally {
      setIsSaving(false);
    }
  };
  
  const handleLogout = () => {
    logout();
    toast.success('Sesión cerrada');
  };
  
  const currentConfig = BUSINESS_CONFIGS[businessType];
  
  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-24 lg:pb-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Ajustes</h1>
        <p className="text-white/50 text-sm mt-1">Personaliza tu experiencia</p>
      </div>
      
      {/* Profile Section */}
      <Card className="bg-zinc-900/50 border-white/10">
        <CardHeader>
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <User className="w-5 h-5 text-white/50" />
            Perfil
          </CardTitle>
          <CardDescription className="text-white/50">
            Tu información personal
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div 
              className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-xl"
              style={{ backgroundColor: primaryColor }}
            >
              {logoUrl ? (
                <img src={logoUrl} alt="Logo" className="w-full h-full object-contain rounded-xl" />
              ) : (
                user?.name?.[0] || user?.businessName?.[0] || 'O'
              )}
            </div>
            <div className="flex-1">
              <p className="text-white font-medium">{user?.name || 'Usuario'}</p>
              <p className="text-white/50 text-sm">{user?.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Branding Section */}
      <Card className="bg-zinc-900/50 border-white/10">
        <CardHeader>
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <Palette className="w-5 h-5 text-white/50" />
            Marca
          </CardTitle>
          <CardDescription className="text-white/50">
            Personaliza el logo y colores de tu app
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Logo Upload */}
          <div className="space-y-3">
            <Label className="text-white/70">Logo del Negocio</Label>
            <div className="flex items-center gap-4">
              <div 
                className="w-20 h-20 rounded-xl border-2 border-dashed border-white/20 flex items-center justify-center overflow-hidden bg-white/5"
                style={{ borderColor: logoUrl ? primaryColor : undefined }}
              >
                {logoUrl ? (
                  <img 
                    src={logoUrl} 
                    alt="Logo" 
                    className="w-full h-full object-contain p-2"
                  />
                ) : (
                  <Camera className="w-8 h-8 text-white/30" />
                )}
              </div>
              
              <div className="flex-1">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleLogoUpload}
                  accept="image/png,image/jpeg,image/svg+xml"
                  className="hidden"
                />
                <Button
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  {isUploading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4 mr-2" />
                  )}
                  {isUploading ? 'Subiendo...' : 'Subir Logo'}
                </Button>
                <p className="text-white/30 text-xs mt-2">
                  PNG o SVG, mínimo 1024x1024px, máx 5MB
                </p>
              </div>
            </div>
          </div>
          
          <Separator className="bg-white/10" />
          
          {/* Business Name */}
          <div className="space-y-2">
            <Label htmlFor="businessName" className="text-white/70">Nombre del Negocio</Label>
            <Input
              id="businessName"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="Estudio Fotográfico García"
              className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
            />
          </div>
          
          {/* Primary Color */}
          <div className="space-y-3">
            <Label className="text-white/70">Color Principal</Label>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map(color => (
                <button
                  key={color.value}
                  onClick={() => setPrimaryColor(color.value)}
                  className={cn(
                    "w-10 h-10 rounded-lg transition-all hover:scale-110",
                    primaryColor === color.value && "ring-2 ring-white ring-offset-2 ring-offset-zinc-900"
                  )}
                  style={{ backgroundColor: color.value }}
                  title={color.label}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Business Type Section */}
      <Card className="bg-zinc-900/50 border-white/10">
        <CardHeader>
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-white/50" />
            Tipo de Negocio
          </CardTitle>
          <CardDescription className="text-white/50">
            La app se adapta a tu profesión
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="text-white/70">Selecciona tu tipo de negocio</Label>
            <Select value={businessType} onValueChange={(v) => setBusinessType(v as BusinessType)}>
              <SelectTrigger className="bg-zinc-800/50 border-white/10 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-white/10">
                {Object.values(BUSINESS_CONFIGS).map(config => (
                  <SelectItem 
                    key={config.id} 
                    value={config.id}
                    className="text-white hover:bg-white/10"
                  >
                    {config.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Business Type Preview */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-white/50 text-xs uppercase tracking-wide mb-3">Vista previa</p>
            
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-white/50">Clientes:</span>
                <span className="text-white ml-2">{currentConfig.terms.client}</span>
              </div>
              <div>
                <span className="text-white/50">Sesiones:</span>
                <span className="text-white ml-2">{currentConfig.terms.sessions}</span>
              </div>
              <div>
                <span className="text-white/50">Álbum:</span>
                <span className="text-white ml-2">
                  {currentConfig.home.showGallery ? 'Sí' : 'No'}
                </span>
              </div>
              <div>
                <span className="text-white/50">Cronómetro:</span>
                <span className="text-white ml-2">
                  {currentConfig.home.enableTimer ? 'Sí' : 'No'}
                </span>
              </div>
              <div>
                <span className="text-white/50">Ingresos:</span>
                <span className="text-white ml-2">
                  {currentConfig.stats.showEarnings ? 'Sí' : 'No'}
                </span>
              </div>
              <div>
                <span className="text-white/50">Notas:</span>
                <span className="text-white ml-2">
                  {currentConfig.stats.showGrades ? 'Sí' : 'No'}
                </span>
              </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-white/10">
              <span className="text-white/50 text-xs">Etiquetas disponibles:</span>
              <div className="flex flex-wrap gap-1 mt-2">
                {currentConfig.clientTags.slice(0, 5).map(tag => (
                  <span 
                    key={tag}
                    className="px-2 py-0.5 rounded text-xs text-white/70 bg-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Save Button */}
      <div className="flex items-center gap-4">
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="flex-1 bg-white text-zinc-900 hover:bg-white/90 gap-2"
        >
          {isSaving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {isSaving ? 'Guardando...' : 'Guardar Cambios'}
        </Button>
      </div>
      
      {/* Logout */}
      <Card className="bg-zinc-900/50 border-white/10">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">Cerrar Sesión</p>
              <p className="text-white/50 text-sm">Salir de tu cuenta</p>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
