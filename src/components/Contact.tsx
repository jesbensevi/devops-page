import ContactForm from './ContactForm';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-white mb-6">
            ¡Conectemos!
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-300 mx-auto mb-8"></div>
          
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Si tienes un proyecto interesante o necesitas consultoría en arquitectura cloud, 
            estaré encantado de colaborar contigo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="order-2 lg:order-1">
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">Envíame un mensaje</h3>
              <p className="text-gray-300">
                Cuéntame sobre tu proyecto. Usualmente respondo dentro de 24 horas.
              </p>
            </div>
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-white mb-8">Otras formas de contacto</h3>
            </div>

            <div className="space-y-6">
              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/30 to-purple-400/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-500 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">Email</h4>
                      <a 
                        href="mailto:jesben2810@gmail.com"
                        className="text-purple-300 hover:text-purple-200 transition-colors"
                      >
                        jesben2810@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/30 to-purple-400/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-purple-500 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-bold">LinkedIn</h4>
                      <a 
                        href="https://www.linkedin.com/in/jesben-sevillano/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-300 hover:text-purple-200 transition-colors"
                      >
                        jesben-sevillano
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-gradient-to-r from-purple-900/40 to-purple-800/30 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <h4 className="text-white font-bold">Tiempo de respuesta</h4>
              </div>
              <p className="text-gray-300 text-sm">
                Usualmente respondo dentro de <strong className="text-purple-300">24 horas</strong>. 
                Para proyectos urgentes, contacto directo por email.
              </p>
            </div>

            {/* Consultation Info */}
            <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20">
              <h4 className="text-white font-bold mb-3">Consultoría disponible</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                  <span>Arquitectura cloud y migración AWS</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                  <span>Implementación DevOps y CI/CD</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                  <span>SRE y observabilidad</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                  <span>Optimización de costos cloud</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-12 border-t border-purple-500/20 text-center">
          <p className="text-gray-400 text-lg">
            © {new Date().getFullYear()} Jesben Sevillano. Construido con Next.js y Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  );
}