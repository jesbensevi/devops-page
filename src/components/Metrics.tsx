'use client';

import { useEffect, useState, useRef } from 'react';

export default function Metrics() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    costReduction: 0,
    deploySpeed: 0,
    mttrReduction: 0,
    uptime: 0,
    projects: 0,
    experience: 0
  });

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateCounters = () => {
    const targets = {
      costReduction: 35,
      deploySpeed: 80,
      mttrReduction: 30,
      uptime: 99.9,
      projects: 15,
      experience: 7
    };

    const duration = 2000; // 2 seconds
    const steps = 60; // 60 FPS
    const stepDuration = duration / steps;

    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setCounts({
        costReduction: Math.round(targets.costReduction * easeOutQuart),
        deploySpeed: Math.round(targets.deploySpeed * easeOutQuart),
        mttrReduction: Math.round(targets.mttrReduction * easeOutQuart),
        uptime: Math.round(targets.uptime * easeOutQuart * 10) / 10,
        projects: Math.round(targets.projects * easeOutQuart),
        experience: Math.round(targets.experience * easeOutQuart)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setCounts(targets);
      }
    }, stepDuration);
  };

  const metrics = [
    {
      icon: '💰',
      value: `${counts.costReduction}%`,
      label: 'Reducción de Costos',
      description: 'Promedio en proyectos cloud',
      color: 'text-green-400',
      bgColor: 'from-green-900/30 to-green-800/20',
      borderColor: 'border-green-500/20 hover:border-green-400/40'
    },
    {
      icon: '🚀',
      value: `${counts.deploySpeed}%`,
      label: 'Faster Deploys',
      description: 'Mejora en velocidad CI/CD',
      color: 'text-orange-400',
      bgColor: 'from-orange-900/30 to-orange-800/20',
      borderColor: 'border-orange-500/20 hover:border-orange-400/40'
    },
    {
      icon: '⚡',
      value: `${counts.mttrReduction}%`,
      label: 'Reducción MTTR',
      description: 'Tiempo medio de recuperación',
      color: 'text-blue-400',
      bgColor: 'from-blue-900/30 to-blue-800/20',
      borderColor: 'border-blue-500/20 hover:border-blue-400/40'
    },
    {
      icon: '🛡️',
      value: `${counts.uptime}%`,
      label: 'Uptime Garantizado',
      description: 'Disponibilidad de sistemas',
      color: 'text-purple-400',
      bgColor: 'from-purple-900/30 to-purple-800/20',
      borderColor: 'border-purple-500/20 hover:border-purple-400/40'
    },
    {
      icon: '📊',
      value: `${counts.projects}+`,
      label: 'Proyectos Completados',
      description: 'Desde 2017 hasta hoy',
      color: 'text-cyan-400',
      bgColor: 'from-cyan-900/30 to-cyan-800/20',
      borderColor: 'border-cyan-500/20 hover:border-cyan-400/40'
    },
    {
      icon: '🎯',
      value: `${counts.experience}+`,
      label: 'Años de Experiencia',
      description: 'En desarrollo y DevOps',
      color: 'text-pink-400',
      bgColor: 'from-pink-900/30 to-pink-800/20',
      borderColor: 'border-pink-500/20 hover:border-pink-400/40'
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-6">
            Impacto en Números
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-300 to-purple-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Resultados cuantificables que demuestran el valor real de las soluciones implementadas
          </p>
        </div>

        {/* Impact Panel */}
        <div className="mb-16">
          <div className="bg-gradient-to-r from-purple-900/40 to-purple-800/30 backdrop-blur-xl rounded-3xl p-8 border border-purple-500/30">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-4">
                Resultados a Simple Vista
              </h3>
              <div className="flex flex-wrap justify-center gap-6">
                <div className="flex items-center space-x-2 bg-green-500/10 px-4 py-2 rounded-full border border-green-500/20">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="text-green-300 font-medium">↓35% Cost</span>
                </div>
                <div className="flex items-center space-x-2 bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20">
                  <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-300"></span>
                  <span className="text-blue-300 font-medium">↑80% Deploy Speed</span>
                </div>
                <div className="flex items-center space-x-2 bg-purple-500/10 px-4 py-2 rounded-full border border-purple-500/20">
                  <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-700"></span>
                  <span className="text-purple-300 font-medium">⏱ MTTR -30%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {metrics.map((metric, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-purple-400/20 rounded-3xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className={`relative bg-gradient-to-br ${metric.bgColor} backdrop-blur-xl rounded-2xl p-8 border ${metric.borderColor} transition-all duration-300 transform hover:scale-105`}>
                <div className="text-center space-y-4">
                  <div className="text-4xl mb-4">{metric.icon}</div>
                  <div className={`text-4xl md:text-5xl font-black ${metric.color} mb-2`}>
                    {metric.value}
                  </div>
                  <div className="text-xl font-bold text-white mb-2">
                    {metric.label}
                  </div>
                  <div className="text-gray-300 text-sm">
                    {metric.description}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Highlights */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-3 p-6 bg-slate-900/50 rounded-2xl border border-purple-500/20">
            <div className="text-3xl font-bold text-purple-300">Multi-Cloud</div>
            <div className="text-gray-300">Expertise en AWS, GCP y arquitecturas híbridas</div>
          </div>
          <div className="text-center space-y-3 p-6 bg-slate-900/50 rounded-2xl border border-purple-500/20">
            <div className="text-3xl font-bold text-purple-300">DevOps Leader</div>
            <div className="text-gray-300">Transformación de equipos y procesos</div>
          </div>
          <div className="text-center space-y-3 p-6 bg-slate-900/50 rounded-2xl border border-purple-500/20">
            <div className="text-3xl font-bold text-purple-300">SRE Expert</div>
            <div className="text-gray-300">Confiabilidad y observabilidad avanzada</div>
          </div>
        </div>
      </div>
    </section>
  );
}