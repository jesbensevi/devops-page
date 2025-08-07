export default function Experience() {
  const experiences = [
    {
      title: "SRE",
      company: "Auna",
      period: "Abril 2023 - Actualidad",
      duration: "2 años 5 meses",
      location: "En remoto",
      achievements: [
        "Arquitectura escalable en AWS con enfoque multicuenta y multitenencia",
        "Desarrollo y mantenimiento de pipelines con testing, linting, despliegues progresivos y rollback automático",
        "Automatización de tareas mediante scripts en Python y Bash sobre entornos Linux",
        "Integración de observabilidad con CloudWatch, Prometheus y Grafana",
        "Aplicación de principios Site Reliability Engineering en servicios core",
        "Gestión de accesos IAM, políticas de red, rotación de secretos y escaneo de seguridad",
        "Facilitación de espacios técnicos compartidos y alineación entre stakeholders técnicos"
      ]
    },
    {
      title: "Senior Cloud Engineer",
      company: "ARKHO",
      period: "Junio 2022 - Septiembre 2023",
      duration: "1 año 4 meses",
      location: "Región Metropolitana de Santiago, Chile",
      achievements: [
        "Clústeres EKS bien estructurados con separación de cargas, control de acceso con RBAC y enfoque multitenorno",
        "Flujos declarativos con GitOps automatizando despliegues en entornos dev, QA y prod usando ArgoCD + Helm",
        "Observabilidad enfocada por equipo con dashboards dedicados que redujeron el MTTA en un 30%",
        "Automatización de entornos híbridos usando Ansible para el despliegue, configuración y mantenimiento de infraestructura on-premise y cloud",
        "Cultura de colaboración técnica con mentoría a equipos, revisiones de código y prácticas de CI/CD compartidas",
        "Monitoreo alineado al negocio con definición de SLI/SLO y alertas que priorizan el impacto en los objetivos clave"
      ]
    },
    {
      title: "Senior Engineer AWS",
      company: "ZerviZ",
      period: "Noviembre 2021 - Marzo 2022",
      duration: "6 meses",
      location: "Región Metropolitana de Santiago, Chile",
      achievements: [
        "Multicloud con AWS y GCP diseñando y operando infraestructura distribuida con enfoque en alta disponibilidad, eficiencia de costos y portabilidad",
        "Migraciones automatizadas sin downtime usando pipelines CI/CD con validaciones y monitoreo en tiempo real",
        "Arquitecturas serverless y event-driven desarrollando funciones en Python, Go y Node.js para flujos desacoplados y escalables en AWS Lambda y GCP Cloud Functions",
        "Infraestructura como código modular con experiencia en Terraform, Pulumi y CDK para definir entornos repetibles, seguros y auditables",
        "Observabilidad centralizada integrando CloudWatch, Prometheus y GCP Cloud Monitoring para una supervisión completa de servicios y métricas clave",
        "Automatización de operaciones diarias con scripting en Bash y Python para backups, sincronización de datos y tareas repetitivas críticas"
      ]
    },
    {
      title: "DevOps",
      company: "Trade Ec",
      period: "Noviembre 2021 - Marzo 2022",
      duration: "5 meses",
      location: "Quito, Ecuador",
      achievements: [
        "Migraciones y optimización de infraestructura desde entornos on-premise a AWS y GCP, logrando una reducción de costos de hasta un 35% y habilitando arquitecturas más resilientes y escalables",
        "Conectividad híbrida y seguridad implementando VPN site-to-site para entornos híbridos con políticas de seguridad avanzadas",
        "Arquitectura orientada a datos con soluciones en GCP (BigQuery, Dataflow, Pub/Sub) y pipelines ETL optimizados para análisis en tiempo real",
        "Microservicios en contenedores con despliegue en Kubernetes (EKS/AKS/GKE) y ECS, con separación de cargas y control granular de recursos",
        "Automatización CI/CD implementando pipelines con GitHub Actions, GitLab CI y AWS CodePipeline, incluyendo testing, despliegues progresivos y rollback automático"
      ]
    },
    {
      title: "DevOps",
      company: "PRAGMA",
      period: "Junio 2021 - Enero 2022",
      duration: "8 meses",
      location: "Lima, Perú",
      achievements: [
        "Flujos CI/CD robustos implementando pipelines con GitHub Actions y GitLab CI para testing, despliegues progresivos y rollback automatizado",
        "Infraestructura como Código en AWS automatización completa de entornos con Terraform y CloudFormation, permitiendo control de versiones, trazabilidad y reproducibilidad",
        "Machine Learning y seguridad automatizada integración de scripts para flujos de ML, validación de modelos y tareas de seguridad continua (rotación de claves, escaneo de vulnerabilidades)",
        "Orquestación de cargas en contenedores gestión eficiente de aplicaciones en AWS ECS y Kubernetes (EKS/GKE), con control granular de recursos y despliegues resilientes",
        "Procesamiento y análisis de datos en GCP uso de BigQuery, Dataflow y Pub/Sub para construcción de pipelines de datos, consultas analíticas y procesamiento distribuido en tiempo real"
      ]
    },
    {
      title: "DevOps",
      company: "Cibergestión",
      period: "Enero 2021 - Junio 2021",
      duration: "6 meses",
      location: "Lima, Perú",
      achievements: [
        "CI/CD multi-entorno diseño de pipelines en GitHub Actions y GitLab CI para entornos dev, QA, staging y prod, con validaciones por ambiente y despliegues auditables",
        "Infraestructura como Código estandarizada automatización de entornos críticos con Terraform, Pulumi o CloudFormation, promoviendo consistencia, seguridad y control de cambios",
        "Machine Learning en producción despliegue de modelos ML junto a pipelines de datos para inferencia en tiempo real y batch, integrando almacenamiento, monitoreo y escalabilidad",
        "Seguridad y observabilidad en producción automatización de controles de seguridad y monitoreo en clústeres ECS y Kubernetes (EKS/GKE), con alertas alineadas a SLOs y políticas de cumplimiento"
      ]
    },
    {
      title: "Desarrollador Back-end",
      company: "Universidad Nacional de Ingeniería",
      period: "Agosto 2020 - Noviembre 2020",
      duration: "4 meses",
      location: "Lima, Perú",
      achievements: [
        "Desarrollo del backend de la aplicación utilizando TypeScript, Express y MongoDB",
        "Despliegue en AWS con configuración de infraestructura cloud"
      ]
    },
    {
      title: "Software Engineer",
      company: "Radio Milenio",
      period: "Enero 2017 - Agosto 2020",
      duration: "3 años 8 meses",
      location: "Lima, Perú",
      achievements: [
        "Desarrollo web full stack: Creación de aplicaciones web utilizando Node.js (Express) para backend y Angular para frontend, con integración a bases de datos relacionales",
        "Soporte a despliegues y migraciones: Participación en despliegue de proyectos a entornos productivos y tareas de mantenimiento, lo que impulsó mi interés en automatización y procesos DevOps",
        "Experiencia en backend multiplataforma: Desarrollo de APIs y servicios con Java (Spring Boot) y .NET Core, y mantenimiento de sistemas legacy en .NET Framework utilizando ADO.NET",
        "Interfaces y diseño web: Creación de vistas responsivas con HTML, CSS y librerías como Bootstrap y jQuery, asegurando compatibilidad y experiencia de usuario básica"
      ]
    }
  ];

  return (
    <section id="experience" className="py-32 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-6">
            Experiencia
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-300 to-purple-500 mx-auto"></div>
        </div>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-purple-400/20 rounded-3xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/40 backdrop-blur-xl rounded-2xl p-10 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <h3 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200">{exp.title}</h3>
                    </div>
                    <div className="text-2xl text-purple-300 font-medium">{exp.company}</div>
                    <div className="flex flex-wrap gap-4 text-gray-400">
                      <span className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                        <span>{exp.period}</span>
                      </span>
                      <span className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span>{exp.duration}</span>
                      </span>
                      <span className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="grid gap-4">
                  {exp.achievements.map((achievement, achievementIndex) => (
                    <div key={achievementIndex} className="group/item flex items-start space-x-4 p-3 rounded-xl hover:bg-purple-500/5 transition-colors duration-200">
                      <div className="mt-2">
                        <div className="w-2 h-2 bg-purple-400 rounded-full group-hover/item:scale-125 transition-transform duration-200"></div>
                      </div>
                      <p className="text-gray-300 leading-relaxed group-hover/item:text-gray-200 transition-colors duration-200">{achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}