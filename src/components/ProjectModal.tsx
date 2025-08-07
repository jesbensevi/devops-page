'use client';

import { useEffect } from 'react';

interface Project {
  id: string;
  title: string;
  client: string;
  description: string;
  stack: string[];
  impact: string;
  impactType: string;
  year: string;
  category: string;
  challenge: string;
  solution: string;
  results: string[];
  timeline: Array<{
    phase: string;
    duration: string;
    description: string;
  }>;
  techDetails: {
    infrastructure: string[];
    deployment: string[];
    monitoring: string[];
  };
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const getImpactColor = (type: string) => {
    switch (type) {
      case 'cost': return 'text-green-400';
      case 'performance': return 'text-blue-400';
      case 'reliability': return 'text-purple-400';
      case 'speed': return 'text-orange-400';
      case 'efficiency': return 'text-cyan-400';
      case 'scalability': return 'text-pink-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl border border-purple-500/30 shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        <div className="overflow-y-auto max-h-[90vh] scrollbar-hide"
             onClick={(e) => e.stopPropagation()}>
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-slate-800/80 hover:bg-slate-700 transition-colors duration-200 flex items-center justify-center group"
          >
            <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <span className="text-sm text-purple-300 font-medium bg-purple-500/10 px-3 py-1 rounded-full">
                  {project.category}
                </span>
                <span className="text-sm text-gray-400">{project.year}</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-4">
                {project.title}
              </h2>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="text-xl text-purple-300 font-medium">{project.client}</div>
                <div className={`text-2xl font-bold ${getImpactColor(project.impactType)}`}>
                  {project.impact}
                </div>
              </div>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Problem → Solution → Impact */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-red-900/20 rounded-2xl p-6 border border-red-500/20">
                <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-red-400 rounded-full mr-3"></span>
                  Problema
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {project.challenge}
                </p>
              </div>
              
              <div className="bg-blue-900/20 rounded-2xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-bold text-blue-300 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                  Solución
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
              
              <div className="bg-green-900/20 rounded-2xl p-6 border border-green-500/20">
                <h3 className="text-xl font-bold text-green-300 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-3"></span>
                  Resultados
                </h3>
                <div className="space-y-2">
                  {project.results.map((result, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <span className="text-green-400 mt-1">•</span>
                      <span className="text-gray-300 text-sm">{result}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-6">Stack Tecnológico</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-purple-300 font-semibold mb-3">Infraestructura</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techDetails.infrastructure.map((tech, index) => (
                      <span
                        key={index}
                        className="text-sm bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full border border-purple-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-blue-300 font-semibold mb-3">Despliegue</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techDetails.deployment.map((tech, index) => (
                      <span
                        key={index}
                        className="text-sm bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-green-300 font-semibold mb-3">Monitoreo</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techDetails.monitoring.map((tech, index) => (
                      <span
                        key={index}
                        className="text-sm bg-green-500/10 text-green-300 px-3 py-1 rounded-full border border-green-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-6">Timeline del Proyecto</h3>
              <div className="space-y-6">
                {project.timeline.map((phase, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                      {index < project.timeline.length - 1 && (
                        <div className="w-px h-16 bg-purple-500/30 mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="flex items-center gap-4 mb-2">
                        <h4 className="text-lg font-semibold text-white">{phase.phase}</h4>
                        <span className="text-sm text-purple-300 bg-purple-500/10 px-2 py-1 rounded">
                          {phase.duration}
                        </span>
                      </div>
                      <p className="text-gray-300">{phase.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="text-center pt-8 border-t border-purple-500/20">
              <p className="text-gray-300 mb-6">
                ¿Interesado en un proyecto similar? Hablemos sobre cómo puedo ayudarte.
              </p>
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25"
              >
                <span>Contactar</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}