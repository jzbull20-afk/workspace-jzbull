'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Camera, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAppStore } from '@/store';
import { toast } from 'sonner';

export function AuthScreen() {
  const { setUser } = useAppStore();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Login state
  const [loginEmail, setLoginEmail] = useState('demo@okume.vz');
  const [loginPassword, setLoginPassword] = useState('demo123');
  
  // Register state
  const [registerName, setRegisterName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerBusinessName, setRegisterBusinessName] = useState('');
  const [registerBusinessType, setRegisterBusinessType] = useState('fotografo');
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Error al iniciar sesión');
      }
      
      setUser(data.user);
      toast.success(`¡Bienvenido, ${data.user.name || data.user.businessName}!`);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: registerEmail,
          password: registerPassword,
          name: registerName,
          businessName: registerBusinessName,
          businessType: registerBusinessType,
        }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Error al crear cuenta');
      }
      
      setUser(data.user);
      toast.success('¡Cuenta creada exitosamente!');
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleDemoLogin = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch('/api/auth/demo', {
        method: 'POST',
      });
      
      const data = await response.json();
      setUser(data.user);
      toast.success('¡Sesión demo iniciada!');
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10 mb-4">
            <Camera className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">Okume VZ</h1>
          <p className="text-white/50 mt-2">Tu negocio, tu marca, tu app</p>
        </div>
        
        <Card className="bg-zinc-900/50 border-white/10 backdrop-blur-xl">
          <Tabs defaultValue="login" className="w-full">
            <CardHeader className="pb-0">
              <TabsList className="grid w-full grid-cols-2 bg-zinc-800/50">
                <TabsTrigger value="login" className="data-[state=active]:bg-white/10">Iniciar Sesión</TabsTrigger>
                <TabsTrigger value="register" className="data-[state=active]:bg-white/10">Crear Cuenta</TabsTrigger>
              </TabsList>
            </CardHeader>
            
            <CardContent className="pt-6">
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email" className="text-white/70">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="tu@email.com"
                      className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30 focus:border-white/30"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-white/70">Contraseña</Label>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30 focus:border-white/30 pr-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-white text-zinc-900 hover:bg-white/90"
                  >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Iniciar Sesión'}
                  </Button>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-white/10" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-zinc-900 px-2 text-white/30">o</span>
                    </div>
                  </div>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleDemoLogin}
                    disabled={isLoading}
                    className="w-full border-white/20 text-white hover:bg-white/10"
                  >
                    Probar Demo (Fotógrafo)
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="register">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-name" className="text-white/70">Tu Nombre</Label>
                    <Input
                      id="register-name"
                      type="text"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      placeholder="Juan García"
                      className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30 focus:border-white/30"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="register-business" className="text-white/70">Nombre del Negocio</Label>
                    <Input
                      id="register-business"
                      type="text"
                      value={registerBusinessName}
                      onChange={(e) => setRegisterBusinessName(e.target.value)}
                      placeholder="Estudio Fotográfico García"
                      className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30 focus:border-white/30"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="register-type" className="text-white/70">Tipo de Negocio</Label>
                    <select
                      id="register-type"
                      value={registerBusinessType}
                      onChange={(e) => setRegisterBusinessType(e.target.value)}
                      className="w-full h-10 px-3 rounded-md bg-zinc-800/50 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                    >
                      <option value="fotografo">Fotógrafo</option>
                      <option value="abogado">Abogado</option>
                      <option value="estudiante">Estudiante</option>
                      <option value="restaurante">Restaurante</option>
                      <option value="electricista">Electricista</option>
                      <option value="personal">Personalizado</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="register-email" className="text-white/70">Email</Label>
                    <Input
                      id="register-email"
                      type="email"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      placeholder="tu@email.com"
                      className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30 focus:border-white/30"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="register-password" className="text-white/70">Contraseña</Label>
                    <div className="relative">
                      <Input
                        id="register-password"
                        type={showPassword ? 'text' : 'password'}
                        value={registerPassword}
                        onChange={(e) => setRegisterPassword(e.target.value)}
                        placeholder="••••••••"
                        className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30 focus:border-white/30 pr-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-white text-zinc-900 hover:bg-white/90"
                  >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Crear Cuenta'}
                  </Button>
                </form>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
        
        <p className="text-center text-white/30 text-xs mt-6">
          Al continuar, aceptas nuestros términos de servicio.
        </p>
      </div>
    </div>
  );
}
