export default function Skills() {
  const skillCategories = [
    {
      title: "Cloud Platforms",
      skills: [
        { name: "AWS", level: 95 },
        { name: "Multi-cloud Architecture", level: 90 },
        { name: "Infrastructure as Code", level: 95 }
      ]
    },
    {
      title: "DevOps & SRE",
      skills: [
        { name: "CI/CD Pipelines", level: 95 },
        { name: "Site Reliability Engineering", level: 90 },
        { name: "Container Orchestration", level: 85 }
      ]
    },
    {
      title: "Monitoring & Observability",
      skills: [
        { name: "CloudWatch", level: 90 },
        { name: "Prometheus & Grafana", level: 85 },
        { name: "Distributed Tracing", level: 80 }
      ]
    },
    {
      title: "Security & Governance",
      skills: [
        { name: "DevSecOps", level: 85 },
        { name: "IAM Management", level: 90 },
        { name: "Security Scanning", level: 80 }
      ]
    },
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 90 },
        { name: "Go", level: 85 },
        { name: "TypeScript", level: 88 }
      ]
    },
    {
      title: "Systems & Administration",
      skills: [
        { name: "Bash Scripting", level: 95 },
        { name: "Linux Administration", level: 95 },
        { name: "Docker & Kubernetes", level: 90 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-32 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-white mb-6">
            Habilidades Técnicas
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-300 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/30 to-purple-400/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-8">{category.title}</h3>
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-3">
                      <div className="flex justify-between text-gray-300">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-purple-300 font-bold">{skill.level}%</span>
                      </div>
                      <div className="relative">
                        <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-purple-600 to-purple-400 h-3 rounded-full transition-all duration-1000 ease-out relative"
                            style={{ width: `${skill.level}%` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Especializado en crear soluciones técnicas robustas que mejoran la confiabilidad, 
            escalabilidad y seguridad de sistemas distribuidos en la nube.
          </p>
        </div>
      </div>
    </section>
  );
}