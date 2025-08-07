'use client';

import { useState } from 'react';
import ProjectModal from './ProjectModal';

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

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects = [
    {
      id: "auna-sre-platform",
      title: "Arquitectura Multi-Cuenta AWS con SRE",
      client: "Auna",
      description: "Implementación de plataforma SRE enterprise con arquitectura multi-cuenta AWS, observabilidad centralizada y automatización completa para aplicaciones críticas de salud.",
      stack: ["AWS Multi-Account", "EKS", "Prometheus", "Grafana", "Terraform", "CloudWatch", "Python"],
      impact: "30% reducción MTTA",
      impactType: "performance",
      year: "2024",
      category: "SRE & AWS",
      challenge: "Aplicaciones críticas distribuidas en múltiples cuentas AWS sin observabilidad centralizada, altos tiempos de recuperación y procesos manuales que generan riesgo operacional.",
      solution: "Arquitectura multi-cuenta con separación por entornos, observabilidad centralizada con métricas SLI/SLO personalizadas, automatización completa del ciclo de vida y políticas de governance como código.",
      results: [
        "Reducción MTTA de 45min a 15min",
        "Observabilidad tiempo real para 50+ microservicios",
        "100% deployments automatizados con rollback",
        "Compliance SOC2 automatizado",
        "Zero-downtime deployments"
      ],
      timeline: [
        {
          phase: "Diseño Multi-Cuenta",
          duration: "Setup inicial",
          description: "Definición de arquitectura de cuentas, políticas IAM y patrones de governance"
        },
        {
          phase: "Observabilidad SRE",
          duration: "Implementación core",
          description: "Stack Prometheus/Grafana, definición SLIs/SLOs y alerting inteligente"
        },
        {
          phase: "Automatización",
          duration: "Optimización final",
          description: "Automatización completa, runbooks y documentation as code"
        }
      ],
      techDetails: {
        infrastructure: ["AWS Organizations", "Control Tower", "EKS", "VPC Peering", "Transit Gateway", "Route53"],
        deployment: ["Terraform", "ArgoCD", "Helm", "GitHub Actions", "AWS CodePipeline"],
        monitoring: ["Prometheus", "Grafana", "AlertManager", "CloudWatch", "AWS X-Ray", "Jaeger"]
      }
    },
    {
      id: "arkho-dataops-etl",
      title: "Plataforma DataOps con ETL y Migraciones",
      client: "ARKHO",
      description: "Modernización completa de infraestructura de datos con pipelines ETL automatizados, migración de servidores legacy y plataforma DataOps para analytics en tiempo real.",
      stack: ["Apache Airflow", "Spark", "Kafka", "PostgreSQL", "Docker", "Kubernetes", "Python"],
      impact: "90% reducción tiempo ETL",
      impactType: "speed",
      year: "2023",
      category: "DataOps & Migration",
      challenge: "Procesos ETL manuales con servidores legacy, pipelines de datos frágiles y migraciones complejas sin automatización, generando bottlenecks en analytics de negocio.",
      solution: "Plataforma DataOps completa con Airflow para orquestación, migración automatizada de 200+ servidores, pipelines de streaming con Kafka y modernización de stack de datos.",
      results: [
        "90% reducción en tiempo de procesamiento ETL",
        "Migración exitosa de 200+ servidores legacy",
        "Pipelines de datos 100% automatizados",
        "Analytics en tiempo real implementado",
        "Zero data loss durante migraciones"
      ],
      timeline: [
        {
          phase: "Migración de Servidores",
          duration: "Fase inicial",
          description: "Assessment, planificación y migración automatizada de infraestructura legacy"
        },
        {
          phase: "Plataforma ETL",
          duration: "Desarrollo core", 
          description: "Implementación Airflow, diseño pipelines y automatización de workflows"
        },
        {
          phase: "Streaming & Analytics",
          duration: "Optimización",
          description: "Kafka para real-time processing y dashboards de business intelligence"
        }
      ],
      techDetails: {
        infrastructure: ["Kubernetes", "Docker", "PostgreSQL", "Redis", "MinIO", "Nginx"],
        deployment: ["Apache Airflow", "Spark", "Kafka", "GitLab CI", "Helm", "Terraform"],
        monitoring: ["Prometheus", "Grafana", "ELK Stack", "Custom Metrics", "Data Quality Checks"]
      }
    },
    {
      id: "trade-eks-aws",
      title: "Migración Completa a EKS y AWS Cloud",
      client: "Trade Ec",
      description: "Migración integral de infraestructura on-premise a AWS EKS con optimización de costos, implementación de mejores prácticas cloud-native y governance automatizada.",
      stack: ["AWS EKS", "Terraform", "Kubernetes", "AWS Lambda", "RDS", "ElastiCache", "CloudFormation"],
      impact: "42% reducción costos",
      impactType: "cost",
      year: "2022",
      category: "AWS Migration",
      challenge: "Infraestructura on-premise costosa y poco escalable, sin automatización ni governance, requiriendo migración completa a cloud con optimización de costos y operaciones.",
      solution: "Migración completa a AWS EKS con arquitectura cloud-native, implementación de FinOps, rightsizing automatizado y governance con políticas como código para control de costos.",
      results: [
        "42% reducción costos totales infraestructura",
        "Migración exitosa 100% workloads a EKS",
        "Implementación completa FinOps",
        "Rightsizing automático de recursos",
        "Governance y compliance automatizados"
      ],
      timeline: [
        {
          phase: "Assessment & Planning",
          duration: "Análisis inicial",
          description: "Auditoría de workloads, diseño arquitectura target y planning de migración"
        },
        {
          phase: "EKS Implementation",
          duration: "Migración core",
          description: "Setup EKS clusters, migración de aplicaciones y configuración de networking"
        },
        {
          phase: "FinOps & Optimization",
          duration: "Optimización",
          description: "Implementación cost optimization, monitoring y automated scaling"
        }
      ],
      techDetails: {
        infrastructure: ["AWS EKS", "VPC", "ALB/NLB", "RDS", "ElastiCache", "S3", "CloudFront"],
        deployment: ["Terraform", "Helm", "ArgoCD", "AWS CodePipeline", "Docker", "Kustomize"],
        monitoring: ["CloudWatch", "AWS Cost Explorer", "Prometheus", "Grafana", "AWS X-Ray"]
      }
    },
    {
      id: "zerviz-serverless-cicd",
      title: "Arquitectura Serverless con CI/CD Avanzado",
      client: "ZerviZ",
      description: "Diseño e implementación de arquitectura serverless completa con pipelines CI/CD avanzados, event-driven processing y auto-scaling para aplicaciones de alta demanda.",
      stack: ["AWS Lambda", "API Gateway", "DynamoDB", "EventBridge", "GitHub Actions", "Serverless Framework"],
      impact: "99.9% uptime garantizado",
      impactType: "reliability",
      year: "2023",
      category: "Serverless & CI/CD",
      challenge: "Aplicaciones monolíticas con escalabilidad limitada, procesos de deployment manuales y falta de resilencia para picos de tráfico impredecibles.",
      solution: "Arquitectura serverless event-driven con Lambda, pipelines CI/CD completamente automatizados, auto-scaling nativo y monitoring proactivo para máxima disponibilidad.",
      results: [
        "99.9% uptime garantizado en producción",
        "Auto-scaling transparente para picos de tráfico",
        "Deployments completamente automatizados",
        "Reducción 80% costos de infraestructura",
        "Zero-maintenance operations"
      ],
      timeline: [
        {
          phase: "Serverless Architecture",
          duration: "Diseño inicial",
          description: "Definición arquitectura event-driven, diseño de funciones Lambda y APIs"
        },
        {
          phase: "CI/CD Implementation",
          duration: "Automatización",
          description: "Pipelines completamente automatizados con testing, security scanning y deployments"
        },
        {
          phase: "Monitoring & Optimization",
          duration: "Operaciones",
          description: "Observabilidad completa, alerting proactivo y optimization continua"
        }
      ],
      techDetails: {
        infrastructure: ["AWS Lambda", "API Gateway", "DynamoDB", "S3", "CloudFront", "EventBridge"],
        deployment: ["Serverless Framework", "GitHub Actions", "AWS SAM", "CloudFormation", "Docker"],
        monitoring: ["CloudWatch", "AWS X-Ray", "Custom Metrics", "Dashboards", "Alerting"]
      }
    },
    {
      id: "multi-tenant-platform",
      title: "Plataforma Multi-Tenant SaaS",
      client: "TechCorp",
      description: "Desarrollo de plataforma SaaS multi-tenant escalable con aislamiento de datos, billing automatizado y architecture patterns para soportar miles de clientes.",
      stack: ["Kubernetes", "PostgreSQL", "Redis", "React", "Node.js", "Stripe", "Terraform"],
      impact: "10x escalabilidad",
      impactType: "scalability", 
      year: "2024",
      category: "SaaS Platform",
      challenge: "Necesidad de construir plataforma SaaS desde cero que soporte múltiples tenants con aislamiento completo, billing complejo y escalabilidad horizontal masiva.",
      solution: "Arquitectura multi-tenant con row-level security, microservicios independientes por dominio, billing automatizado con Stripe y patterns de escalabilidad para growth exponencial.",
      results: [
        "Soporte para 1000+ tenants concurrentes",
        "Aislamiento completo de datos por tenant",
        "Billing automatizado multi-currency",
        "Escalabilidad horizontal transparente",
        "99.95% SLA garantizado"
      ],
      timeline: [
        {
          phase: "Multi-Tenant Architecture",
          duration: "Foundation",
          description: "Diseño patterns multi-tenancy, database sharding y tenant isolation"
        },
        {
          phase: "Billing & Payments",
          duration: "Monetization",
          description: "Integración Stripe, usage-based billing y subscription management"
        },
        {
          phase: "Scale & Performance",
          duration: "Growth",
          description: "Optimization para scale, caching strategies y performance tuning"
        }
      ],
      techDetails: {
        infrastructure: ["Kubernetes", "PostgreSQL", "Redis", "RabbitMQ", "Nginx", "Docker"],
        deployment: ["Helm", "ArgoCD", "GitHub Actions", "Terraform", "Kustomize"],
        monitoring: ["Prometheus", "Grafana", "Jaeger", "Custom Business Metrics", "Alerting"]
      }
    },
    {
      id: "fintech-compliance-platform",
      title: "Plataforma FinTech con Compliance Automatizado",
      client: "FinanceFlow",
      description: "Arquitectura completa para FinTech con compliance automatizado, processing de pagos en tiempo real, fraud detection y auditoría completa para regulaciones financieras.",
      stack: ["AWS", "Kubernetes", "PostgreSQL", "Kafka", "Python", "ML Models", "Blockchain"],
      impact: "100% compliance automatizado",
      impactType: "efficiency",
      year: "2024", 
      category: "FinTech & Compliance",
      challenge: "Requerimientos estrictos de compliance financiero, processing de pagos de alta frecuencia, fraud detection en tiempo real y auditoría completa para reguladores.",
      solution: "Plataforma end-to-end con compliance automatizado, ML para fraud detection, blockchain para auditoría inmutable y architecture event-sourcing para full traceability.",
      results: [
        "100% compliance automatizado (PCI-DSS, SOX)",
        "Processing 10K+ transacciones por segundo",
        "Fraud detection 99.8% accuracy",
        "Auditoría completa en tiempo real",
        "Zero compliance violations"
      ],
      timeline: [
        {
          phase: "Compliance Framework",
          duration: "Foundation",
          description: "Implementación PCI-DSS, SOX compliance y automated audit trails"
        },
        {
          phase: "Payment Processing",
          duration: "Core Platform",
          description: "High-frequency payment processing con fraud detection en tiempo real"
        },
        {
          phase: "ML & Blockchain",
          duration: "Advanced Features", 
          description: "Machine learning para fraud prevention y blockchain para immutable audit"
        }
      ],
      techDetails: {
        infrastructure: ["AWS", "Kubernetes", "PostgreSQL", "Kafka", "Redis", "Vault"],
        deployment: ["Terraform", "Helm", "GitOps", "Encrypted Pipelines", "Security Scanning"],
        monitoring: ["Compliance Dashboards", "Real-time Monitoring", "Fraud Alerts", "Audit Logs"]
      }
    }
  ];

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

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

  const getImpactIcon = (type: string) => {
    switch (type) {
      case 'cost': return '💰';
      case 'performance': return '⚡';
      case 'reliability': return '🛡️';
      case 'speed': return '🚀';
      case 'efficiency': return '⚙️';
      case 'scalability': return '📈';
      default: return '📊';
    }
  };

  return (
    <section id="projects" className="py-32 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-white mb-6">
            Proyectos Destacados
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-purple-300 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Casos de estudio reales con impacto cuantificable en arquitectura cloud, 
            migración de infraestructura y optimización de procesos DevOps.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-purple-400/20 rounded-3xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/40 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 transform hover:scale-105 h-full flex flex-col">
                
                {/* Header */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-purple-300 font-medium bg-purple-500/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <span className="text-xs text-gray-400">{project.year}</span>
                  </div>
                  <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-2">
                    {project.title}
                  </h3>
                  <div className="text-purple-300 text-sm font-medium mb-3">{project.client}</div>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="mb-6">
                  <div className="text-xs text-gray-400 mb-2">Stack Tecnológico</div>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="text-xs bg-slate-700/50 text-gray-300 px-2 py-1 rounded-md border border-purple-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Impact */}
                <div className="pt-4 border-t border-purple-500/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{getImpactIcon(project.impactType)}</span>
                      <span className={`font-bold ${getImpactColor(project.impactType)}`}>
                        {project.impact}
                      </span>
                    </div>
                    <button 
                      onClick={() => openModal(project)}
                      className="group/btn text-purple-300 hover:text-white text-sm font-medium transition-colors duration-200"
                    >
                      Ver detalles
                      <svg className="inline-block w-4 h-4 ml-1 transform group-hover/btn:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-purple-900/30 to-purple-800/20 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30">
            <div className="text-left">
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 mb-2">
                ¿Tienes un proyecto similar?
              </div>
              <div className="text-purple-300">
                Consultoría personalizada en arquitectura cloud y DevOps
              </div>
            </div>
            <a
              href="#contact"
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 font-medium"
            >
              Hablemos
            </a>
          </div>
        </div>
        
        {/* Modal */}
        <ProjectModal 
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      </div>
    </section>
  );
}