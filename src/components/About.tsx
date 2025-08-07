export default function About() {
  return (
    <section id="about" className="py-32 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-white mb-6">
            Acerca de mí
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-300 mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-gray-300 border-l-4 border-purple-500 pl-6">
                Senior Cloud & Platform Engineer especializado en diseño e implementación 
                de soluciones escalables, resilientes y seguras en entornos multicloud.
              </p>
              
              <p className="text-gray-300">
                Con sólida experiencia en automatización, observabilidad y arquitectura 
                de infraestructura bajo principios DevOps, SRE e Infraestructura como Código.
              </p>
              
              <p className="text-gray-300">
                Amplio dominio en provisión de infraestructura, orquestación de contenedores, 
                despliegue continuo y estrategias de monitoreo proactivo alineadas al negocio.
              </p>
              
              <p className="text-gray-300 border-l-4 border-purple-300 pl-6">
                Reconocido por el liderazgo técnico, colaboración con equipos multidisciplinarios 
                y enfoque en soluciones robustas y orientadas a resultados.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="group relative bg-gradient-to-br from-purple-900/30 to-purple-800/20 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 text-center space-y-3">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-100">6+</div>
                <div className="text-gray-300 font-medium">Años de experiencia</div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-purple-900/30 to-purple-800/20 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 text-center space-y-3">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-100">3</div>
                <div className="text-gray-300 font-medium">Certificaciones AWS</div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-purple-900/30 to-purple-800/20 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 text-center space-y-3">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-100">DevOps</div>
                <div className="text-gray-300 font-medium">Metodología principal</div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-purple-900/30 to-purple-800/20 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 text-center space-y-3">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-purple-100">SRE</div>
                <div className="text-gray-300 font-medium">Cultura de confiabilidad</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}