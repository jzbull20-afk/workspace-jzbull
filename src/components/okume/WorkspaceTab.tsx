'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Plus, 
  FolderOpen, 
  FileText, 
  ChevronRight, 
  ChevronDown,
  MoreVertical,
  Edit,
  Trash2,
  Search,
  Folder,
  FolderPlus,
  File,
  Hash,
  Pin,
  Clock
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
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

// Demo projects and notes
const DEMO_PROJECTS = [
  { 
    id: '1', 
    name: 'Boda García-Cruz', 
    color: '#1F4E79',
    clientId: '1',
    createdAt: new Date(2025, 2, 15),
    notes: [
      { id: '1-1', title: 'Lista de fotos requeridas', content: '- Foto de los novios en el altar\n- Foto con los padres\n- Foto con los padrinos\n- Foto grupal de invitados', tags: ['checklist'], updatedAt: new Date(2025, 2, 15) },
      { id: '1-2', title: 'Contrato', content: 'Paquete Boda Premium\n- 8 horas de cobertura\n- 500 fotos editadas\n- Álbum físico incluido\n- Video resumen 5 min', tags: ['contrato'], updatedAt: new Date(2025, 2, 14) },
    ]
  },
  { 
    id: '2', 
    name: 'Corporativo TechStartup', 
    color: '#4CAF50',
    clientId: '2',
    createdAt: new Date(2025, 2, 10),
    notes: [
      { id: '2-1', title: 'Briefing del proyecto', content: 'Fotos corporativas para web y LinkedIn\n- CEO y equipo directivo\n- Oficinas\n- Ambiente de trabajo', tags: ['briefing'], updatedAt: new Date(2025, 2, 10) },
    ]
  },
  { 
    id: '3', 
    name: 'Templates', 
    color: '#9C27B0',
    clientId: null,
    createdAt: new Date(2025, 1, 1),
    isTemplate: true,
    notes: [
      { id: '3-1', title: 'Contrato Boda', content: 'CONTRATO DE SERVICIOS FOTOGRÁFICOS\n\nCliente: [NOMBRE]\nFecha del evento: [FECHA]\nLugar: [UBICACIÓN]\n\nPaquete seleccionado: [PAQUETE]\nPrecio total: €[PRECIO]', tags: ['template'], updatedAt: new Date(2025, 1, 1) },
      { id: '3-2', title: 'Checklist Pre-Sesión', content: '□ Baterías cargadas\n□ Tarjetas de memoria formateadas\n□ Lentes limpios\n□ Flash funcional\n□ Props preparados\n□ Dirección confirmada', tags: ['template', 'checklist'], updatedAt: new Date(2025, 1, 1) },
    ]
  },
];

const QUICK_NOTES = [
  { id: 'q1', title: 'Ideas para shots creativos', content: 'Usar espejos para reflejos\nSiluetas al atardecer\nFotos aéreas con drone', tags: ['ideas'] },
  { id: 'q2', title: 'Proveedores recomendados', content: 'Maquilladora: Laura (612 345 678)\nFloristería: Rosas Madrid\nCatering: Gourmet Events', tags: ['proveedores'] },
];

export function WorkspaceTab() {
  const { user } = useAppStore();
  const [projects, setProjects] = useState(DEMO_PROJECTS);
  const [quickNotes, setQuickNotes] = useState(QUICK_NOTES);
  const [expandedProjects, setExpandedProjects] = useState<string[]>(['1']);
  const [selectedNote, setSelectedNote] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddProjectOpen, setIsAddProjectOpen] = useState(false);
  const [isAddNoteOpen, setIsAddNoteOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<any>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  
  const [projectForm, setProjectForm] = useState({
    name: '',
    color: '#1F4E79',
  });
  
  const [noteForm, setNoteForm] = useState({
    title: '',
    content: '',
    tags: '',
  });
  
  const toggleProject = (projectId: string) => {
    setExpandedProjects(prev =>
      prev.includes(projectId)
        ? prev.filter(id => id !== projectId)
        : [...prev, projectId]
    );
  };
  
  const handleAddProject = () => {
    if (!projectForm.name.trim()) {
      toast.error('El nombre es obligatorio');
      return;
    }
    
    const newProject = {
      id: Date.now().toString(),
      name: projectForm.name,
      color: projectForm.color,
      clientId: null,
      createdAt: new Date(),
      notes: [],
    };
    
    setProjects([newProject, ...projects]);
    setIsAddProjectOpen(false);
    setProjectForm({ name: '', color: '#1F4E79' });
    toast.success('Proyecto creado');
  };
  
  const handleAddNote = () => {
    if (!noteForm.title.trim()) {
      toast.error('El título es obligatorio');
      return;
    }
    
    const newNote = {
      id: Date.now().toString(),
      title: noteForm.title,
      content: noteForm.content,
      tags: noteForm.tags.split(',').map(t => t.trim()).filter(Boolean),
      updatedAt: new Date(),
    };
    
    if (selectedProjectId) {
      setProjects(projects.map(p =>
        p.id === selectedProjectId
          ? { ...p, notes: [...p.notes, newNote] }
          : p
      ));
    } else {
      setQuickNotes([newNote, ...quickNotes]);
    }
    
    setIsAddNoteOpen(false);
    setNoteForm({ title: '', content: '', tags: '' });
    setSelectedProjectId(null);
    toast.success('Nota creada');
  };
  
  const handleUpdateNote = () => {
    if (!editingNote) return;
    
    const updatedNote = {
      ...editingNote,
      title: noteForm.title,
      content: noteForm.content,
      tags: noteForm.tags.split(',').map((t: string) => t.trim()).filter(Boolean),
      updatedAt: new Date(),
    };
    
    // Update in projects
    let found = false;
    const updatedProjects = projects.map(p => {
      const noteIndex = p.notes.findIndex(n => n.id === editingNote.id);
      if (noteIndex !== -1) {
        found = true;
        return {
          ...p,
          notes: p.notes.map(n => n.id === editingNote.id ? updatedNote : n)
        };
      }
      return p;
    });
    
    if (found) {
      setProjects(updatedProjects);
    } else {
      // Update in quick notes
      setQuickNotes(quickNotes.map(n => n.id === editingNote.id ? updatedNote : n));
    }
    
    setSelectedNote(updatedNote);
    setEditingNote(null);
    setIsAddNoteOpen(false);
    setNoteForm({ title: '', content: '', tags: '' });
    toast.success('Nota actualizada');
  };
  
  const handleDeleteNote = (noteId: string) => {
    // Try to delete from projects
    let found = false;
    const updatedProjects = projects.map(p => {
      const noteIndex = p.notes.findIndex(n => n.id === noteId);
      if (noteIndex !== -1) {
        found = true;
        return { ...p, notes: p.notes.filter(n => n.id !== noteId) };
      }
      return p;
    });
    
    if (found) {
      setProjects(updatedProjects);
    } else {
      setQuickNotes(quickNotes.filter(n => n.id !== noteId));
    }
    
    setSelectedNote(null);
    toast.success('Nota eliminada');
  };
  
  const handleDeleteProject = (projectId: string) => {
    setProjects(projects.filter(p => p.id !== projectId));
    if (selectedNote && projects.find(p => p.notes.some(n => n.id === selectedNote.id))) {
      setSelectedNote(null);
    }
    toast.success('Proyecto eliminado');
  };
  
  const openEditNote = (note: any) => {
    setEditingNote(note);
    setNoteForm({
      title: note.title,
      content: note.content,
      tags: note.tags?.join(', ') || '',
    });
    setIsAddNoteOpen(true);
  };
  
  const openNote = (note: any) => {
    setSelectedNote(note);
  };
  
  // Filter notes by search
  const filteredProjects = projects.map(p => ({
    ...p,
    notes: p.notes.filter(n =>
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.notes.length > 0
  );
  
  const filteredQuickNotes = quickNotes.filter(n =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className="flex flex-col lg:flex-row gap-6 pb-24 lg:pb-6">
      {/* Sidebar - Project Tree */}
      <div className="lg:w-72 shrink-0">
        <Card className="bg-zinc-900/50 border-white/10 h-full">
          <CardHeader className="pb-3 border-b border-white/10">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-white">Proyectos</CardTitle>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => setIsAddProjectOpen(true)}
                className="text-white/50 hover:text-white hover:bg-white/10"
              >
                <FolderPlus className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="relative mt-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <Input
                placeholder="Buscar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-8 bg-white/5 border-white/10 text-white placeholder:text-white/30 text-sm"
              />
            </div>
          </CardHeader>
          
          <ScrollArea className="h-[calc(100vh-320px)] lg:h-[calc(100vh-260px)]">
            <CardContent className="p-2">
              {/* Quick Notes Section */}
              <div className="mb-4">
                <div className="flex items-center justify-between px-2 py-1">
                  <span className="text-xs text-white/50 uppercase tracking-wide">Notas Rápidas</span>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => {
                      setSelectedProjectId(null);
                      setIsAddNoteOpen(true);
                    }}
                    className="h-6 w-6 p-0 text-white/50 hover:text-white"
                  >
                    <Plus className="w-3 h-3" />
                  </Button>
                </div>
                
                {filteredQuickNotes.map(note => (
                  <button
                    key={note.id}
                    onClick={() => openNote(note)}
                    className={cn(
                      "w-full flex items-center gap-2 px-2 py-1.5 rounded text-left text-sm hover:bg-white/5 transition-colors",
                      selectedNote?.id === note.id && "bg-white/10"
                    )}
                  >
                    <FileText className="w-4 h-4 text-white/40 shrink-0" />
                    <span className="text-white/80 truncate">{note.title}</span>
                  </button>
                ))}
              </div>
              
              {/* Projects */}
              <div className="space-y-1">
                {filteredProjects.map(project => (
                  <div key={project.id}>
                    <div 
                      className="flex items-center gap-1 px-2 py-1.5 rounded hover:bg-white/5 cursor-pointer group"
                      onClick={() => toggleProject(project.id)}
                    >
                      {expandedProjects.includes(project.id) ? (
                        <ChevronDown className="w-4 h-4 text-white/40" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-white/40" />
                      )}
                      
                      <FolderOpen 
                        className="w-4 h-4 shrink-0" 
                        style={{ color: project.color }}
                      />
                      <span className="text-white/80 text-sm truncate flex-1">{project.name}</span>
                      
                      <div className="hidden group-hover:flex items-center gap-1">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProjectId(project.id);
                            setIsAddNoteOpen(true);
                          }}
                          className="h-5 w-5 p-0 text-white/40 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                        
                        {!project.isTemplate && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                size="sm" 
                                variant="ghost"
                                onClick={(e) => e.stopPropagation()}
                                className="h-5 w-5 p-0 text-white/40 hover:text-white"
                              >
                                <MoreVertical className="w-3 h-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="bg-zinc-900 border-white/10">
                              <DropdownMenuItem 
                                onClick={() => handleDeleteProject(project.id)}
                                className="text-red-400 hover:text-red-300 hover:bg-white/10"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Eliminar
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </div>
                    </div>
                    
                    {expandedProjects.includes(project.id) && project.notes.length > 0 && (
                      <div className="ml-4 pl-2 border-l border-white/10 mt-1 space-y-0.5">
                        {project.notes.map(note => (
                          <button
                            key={note.id}
                            onClick={() => openNote(note)}
                            className={cn(
                              "w-full flex items-center gap-2 px-2 py-1 rounded text-left text-sm hover:bg-white/5 transition-colors",
                              selectedNote?.id === note.id && "bg-white/10"
                            )}
                          >
                            <FileText className="w-3.5 h-3.5 text-white/30 shrink-0" />
                            <span className="text-white/60 truncate">{note.title}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </ScrollArea>
        </Card>
      </div>
      
      {/* Main Content - Note Editor */}
      <div className="flex-1">
        {selectedNote ? (
          <Card className="bg-zinc-900/50 border-white/10 h-full">
            <CardHeader className="border-b border-white/10 pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl text-white">{selectedNote.title}</CardTitle>
                  <div className="flex items-center gap-3 mt-2">
                    {selectedNote.tags?.map((tag: string) => (
                      <Badge key={tag} variant="outline" className="border-white/20 text-white/50 text-xs">
                        <Hash className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                    <span className="text-white/30 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {format(selectedNote.updatedAt, "d MMM yyyy", { locale: es })}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => openEditNote(selectedNote)}
                    className="text-white/50 hover:text-white hover:bg-white/10"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => handleDeleteNote(selectedNote.id)}
                    className="text-red-400/50 hover:text-red-400 hover:bg-white/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="p-6">
              <div className="prose prose-invert prose-sm max-w-none">
                {selectedNote.content.split('\n').map((line: string, i: number) => {
                  if (line.startsWith('- ')) {
                    return (
                      <div key={i} className="flex items-start gap-2 text-white/80">
                        <span className="text-white/30">•</span>
                        <span>{line.slice(2)}</span>
                      </div>
                    );
                  }
                  if (line.startsWith('□ ')) {
                    return (
                      <div key={i} className="flex items-start gap-2 text-white/80">
                        <span className="text-white/30">☐</span>
                        <span>{line.slice(2)}</span>
                      </div>
                    );
                  }
                  if (line.trim() === '') {
                    return <div key={i} className="h-4" />;
                  }
                  return <p key={i} className="text-white/80">{line}</p>;
                })}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-zinc-900/50 border-white/10 h-full min-h-[400px] flex items-center justify-center">
            <div className="text-center">
              <FileText className="w-16 h-16 text-white/10 mx-auto mb-4" />
              <p className="text-white/50">Selecciona una nota para ver su contenido</p>
              <p className="text-white/30 text-sm mt-2">O crea una nueva nota</p>
            </div>
          </Card>
        )}
      </div>
      
      {/* Add Project Modal */}
      <Dialog open={isAddProjectOpen} onOpenChange={setIsAddProjectOpen}>
        <DialogContent className="bg-zinc-900 border-white/10 text-white max-w-sm">
          <DialogHeader>
            <DialogTitle>Nuevo Proyecto</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="projectName" className="text-white/70">Nombre</Label>
              <Input
                id="projectName"
                value={projectForm.name}
                onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                placeholder="Nombre del proyecto"
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-white/70">Color</Label>
              <div className="flex gap-2 flex-wrap">
                {['#1F4E79', '#4CAF50', '#9C27B0', '#FF5722', '#00BCD4', '#FFC107', '#E91E63', '#607D8B'].map(color => (
                  <button
                    key={color}
                    onClick={() => setProjectForm({ ...projectForm, color })}
                    className={cn(
                      "w-8 h-8 rounded-full transition-all",
                      projectForm.color === color && "ring-2 ring-white ring-offset-2 ring-offset-zinc-900"
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsAddProjectOpen(false)}
              className="border-white/10 text-white hover:bg-white/10"
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleAddProject}
              className="bg-white text-zinc-900 hover:bg-white/90"
            >
              Crear
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Add/Edit Note Modal */}
      <Dialog open={isAddNoteOpen} onOpenChange={(open) => {
        setIsAddNoteOpen(open);
        if (!open) {
          setEditingNote(null);
          setNoteForm({ title: '', content: '', tags: '' });
        }
      }}>
        <DialogContent className="bg-zinc-900 border-white/10 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingNote ? 'Editar Nota' : 'Nueva Nota'}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="noteTitle" className="text-white/70">Título *</Label>
              <Input
                id="noteTitle"
                value={noteForm.title}
                onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })}
                placeholder="Título de la nota"
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="noteContent" className="text-white/70">Contenido</Label>
              <Textarea
                id="noteContent"
                value={noteForm.content}
                onChange={(e) => setNoteForm({ ...noteForm, content: e.target.value })}
                placeholder="Escribe tu nota aquí..."
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30 min-h-[200px]"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="noteTags" className="text-white/70">Etiquetas (separadas por coma)</Label>
              <Input
                id="noteTags"
                value={noteForm.tags}
                onChange={(e) => setNoteForm({ ...noteForm, tags: e.target.value })}
                placeholder="checklist, contrato, ideas"
                className="bg-zinc-800/50 border-white/10 text-white placeholder:text-white/30"
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsAddNoteOpen(false);
                setEditingNote(null);
              }}
              className="border-white/10 text-white hover:bg-white/10"
            >
              Cancelar
            </Button>
            <Button 
              onClick={editingNote ? handleUpdateNote : handleAddNote}
              className="bg-white text-zinc-900 hover:bg-white/90"
            >
              {editingNote ? 'Guardar' : 'Crear'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
