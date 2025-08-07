export default function Certifications() {
  const certifications = [
    {
      title: "AWS Certified Solutions Architect – Professional",
      issuer: "Amazon Web Services (AWS)",
      period: "Julio 2025 - Julio 2028",
      description: "Certificación de nivel avanzado que valida la expertise en diseño de sistemas distribuidos en AWS.",
      badge: "🏆"
    },
    {
      title: "AWS Certified Developer – Associate",
      issuer: "Amazon Web Services (AWS)",
      period: "Agosto 2023 - Agosto 2026",
      description: "Certificación que demuestra habilidades en desarrollo y mantenimiento de aplicaciones en AWS.",
      badge: "🔧"
    },
    {
      title: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services (AWS)",
      period: "Diciembre 2022 - Julio 2028",
      credentialId: "BQBHOB22YM1EIC35",
      description: "Certificación fundamental que valida conocimientos en arquitectura de soluciones AWS.",
      badge: "🏗️"
    }
  ];

  return (
    <section id="certifications" className="py-32 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-6">
            Certificaciones
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-300 to-purple-500 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-purple-400/20 rounded-3xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/40 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 transform hover:scale-105">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="text-4xl filter drop-shadow-lg">{cert.badge}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-3 leading-tight">{cert.title}</h3>
                    <div className="text-purple-300 font-medium mb-2">{cert.issuer}</div>
                    <div className="text-gray-400 text-sm">{cert.period}</div>
                    {cert.credentialId && (
                      <div className="text-gray-400 text-sm mt-2 font-mono">
                        ID: {cert.credentialId}
                      </div>
                    )}
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {cert.description}
                </p>
                
                <div className="pt-4 border-t border-purple-500/20">
                  <div className="flex items-center space-x-2 text-purple-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                    <span className="text-sm font-medium">Verificado</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
          <div className="group relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/30 to-purple-400/30 rounded-2xl blur opacity-75"></div>
            <div className="relative flex items-center space-x-6 bg-gradient-to-br from-slate-900/90 to-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30">
              <div className="relative">
                <svg className="w-16 h-16 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"/>
                </svg>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
              </div>
              <div className="text-left">
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200">AWS Certified Professional</div>
                <div className="text-purple-300 font-medium">Múltiples certificaciones activas</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}