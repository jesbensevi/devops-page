'use client';

interface ResultCase {
  id: string;
  client: string;
  challenge: string;
  solution: string;
  impact: string;
  metric: string;
  testimonial: string;
  role: string;
  avatar: string;
}

export default function Results() {
  const results: ResultCase[] = [
    {
      id: "auna-cost-reduction",
      client: "Auna",
      challenge: "Infraestructura AWS costosa con múltiples cuentas sin optimización",
      solution: "Implementación de arquitectura multi-cuenta optimizada con FinOps",
      impact: "35% reducción en costos de infraestructura",
      metric: "~$18K ahorrados mensualmente",
      testimonial: "Jesben transformó nuestra infraestructura AWS. Su expertise en arquitectura multi-cuenta y FinOps nos permitió optimizar costos significativamente sin comprometer la performance.",
      role: "DevOps Manager",
      avatar: "JA"
    },
    {
      id: "deployment-speed",
      client: "Trade Ec",
      challenge: "Deployments manuales lentos con alta probabilidad de errores",
      solution: "Pipeline CI/CD completamente automatizado con EKS",
      impact: "80% reducción en tiempo de deployment",
      metric: "De 45min a 8min por deploy",
      testimonial: "La automatización que implementó Jesben revolucionó nuestros procesos. Los deployments pasaron de ser un dolor de cabeza a un proceso completamente fluido y confiable.",
      role: "CTO",
      avatar: "MR"
    },
    {
      id: "uptime-improvement", 
      client: "ZerviZ",
      challenge: "Arquitectura monolítica con problemas de escalabilidad",
      solution: "Migración a arquitectura serverless con auto-scaling",
      impact: "99.9% uptime garantizado",
      metric: "De 95% a 99.9% disponibilidad",
      testimonial: "Su experiencia en serverless y event-driven architecture nos permitió escalar sin preocuparnos por la infraestructura. Los resultados hablan por sí solos.",
      role: "Lead Engineer",
      avatar: "LP"
    },
    {
      id: "data-processing",
      client: "ARKHO",
      challenge: "Procesos ETL manuales que tomaban horas en completarse con alta probabilidad de errores",
      solution: "Plataforma DataOps automatizada con Airflow y Spark",
      impact: "90% reducción en tiempo de procesamiento",
      metric: "De 8h a 45min procesamiento",
      testimonial: "Jesben nos ayudó a modernizar completamente nuestros procesos de datos. Su conocimiento en DataOps y automatización fue clave para nuestro éxito.",
      role: "Data Engineering Manager", 
      avatar: "CR"
    }
  ];

  return (
    <section id="results" className="py-32 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-white mb-6">
            Resultados de Impacto
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-300 mx-auto mb-8"></div>
          
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-4xl mx-auto">
            Casos reales de transformación digital con impacto cuantificable en organizaciones 
            de diferentes sectores e industrias.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {results.map((result) => (
            <div key={result.id} className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-purple-400/20 rounded-3xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/40 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                {/* Client & Metric Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200">
                    {result.client}
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
                      {result.impact}
                    </div>
                    <div className="text-sm text-gray-400">{result.metric}</div>
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      <h4 className="text-red-300 font-semibold">Desafío</h4>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {result.challenge}
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <h4 className="text-green-300 font-semibold">Solución</h4>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {result.solution}
                    </p>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="bg-gradient-to-r from-purple-900/30 to-purple-800/20 rounded-2xl p-6 border border-purple-500/30">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                      {result.avatar}
                    </div>
                    <div className="flex-1">
                      <blockquote className="text-gray-200 italic mb-3 leading-relaxed">
                        &ldquo;{result.testimonial}&rdquo;
                      </blockquote>
                      <div className="text-purple-300 text-sm font-medium">
                        {result.role}, {result.client}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="mt-20 grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300 mb-2">
              $180K+
            </div>
            <div className="text-gray-400">Ahorros generados</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-2">
              99.9%
            </div>
            <div className="text-gray-400">Uptime promedio</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300 mb-2">
              15+
            </div>
            <div className="text-gray-400">Proyectos completados</div>
          </div>
          
          <div className="text-center">
            <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400 mb-2">
              65%
            </div>
            <div className="text-gray-400">Reducción promedio MTTA</div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center space-x-6 bg-gradient-to-r from-purple-900/40 to-purple-800/30 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30">
            <div className="text-left">
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-2">
                ¿Quieres resultados similares?
              </div>
              <div className="text-purple-300">
                Hablemos sobre cómo puedo ayudar a tu organización
              </div>
            </div>
            <a
              href="#contact"
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 font-medium"
            >
              Contactar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}