import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { GraduationCap, Briefcase, Code, Heart, Award, Calendar } from 'lucide-react'

const Timeline = () => {
  const timelineEvents = [
    {
      year: '2020',
      title: 'Início da Jornada',
      icon: GraduationCap,
      color: 'blue',
      description: 'Início da graduação e primeira experiência profissional',
      events: [
        {
          title: 'Início da Graduação',
          organization: 'UFAM - Engenharia de Produção',
          period: '2020 - Presente',
          description: 'Início do curso de Engenharia de Produção na Universidade Federal do Amazonas.',
          achievements: ['Primeiro período concluído', 'Adaptação ao ensino remoto']
        },
        {
          title: 'Primeiro Emprego',
          organization: 'Inovepro - Consultoria de Projetos',
          period: 'Março - Dezembro 2020',
          description: 'Primeira experiência profissional como Trainee Comercial.',
          achievements: ['Captação de leads', 'Reuniões com clientes', 'Habilidades de pré-venda']
        }
      ]
    },
    {
      year: '2021-2022',
      title: 'Experiência Industrial',
      icon: Briefcase,
      color: 'green',
      description: 'Desenvolvimento profissional no setor industrial',
      events: [
        {
          title: 'Conipa - Grupo Vivara',
          organization: 'Polo Industrial de Manaus',
          period: 'Aproximadamente 2 anos',
          description: 'Evolução profissional em diferentes setores da empresa.',
          achievements: ['Jovem Aprendiz', 'Controle Documental', 'Engenharia da Qualidade', 'Auditoria ISO 9001']
        }
      ]
    },
    {
      year: '2022-2023',
      title: 'Projetos Técnicos',
      icon: Code,
      color: 'purple',
      description: 'Desenvolvimento de projetos de automação e pesquisa',
      events: [
        {
          title: 'Robô de Trading',
          organization: 'Projeto Pessoal',
          period: '2022',
          description: 'Sistema automatizado para operações com criptomoedas.',
          achievements: ['Backtrader', 'Estratégias matemáticas', 'Testes simulados']
        },
        {
          title: 'Sistema IoT',
          organization: 'UFAM - Projeto Técnico',
          period: '2022-2023',
          description: 'Retrofit para eficiência energética em ar-condicionados.',
          achievements: ['Sensores inteligentes', 'MQTT', 'Home Assistant']
        }
      ]
    },
    {
      year: '2023',
      title: 'Trabalho Voluntário',
      icon: Heart,
      color: 'red',
      description: 'Contribuição social e desenvolvimento de projetos comunitários',
      events: [
        {
          title: 'Instituto Sumaúma',
          organization: 'ONG Socioambiental',
          period: '8 meses',
          description: 'Apoio técnico em relatórios e captação de recursos.',
          achievements: ['Relatório anual', 'Projetos técnicos', 'Documentação']
        },
        {
          title: 'Ministério CNIB Design',
          organization: 'Igreja Local',
          period: 'Experiência passada',
          description: 'Suporte visual ao ensino bíblico.',
          achievements: ['Logotipos', 'Material visual', 'Slides semanais']
        }
      ]
    },
    {
      year: '2024',
      title: 'Consolidação',
      icon: Award,
      color: 'orange',
      description: 'Foco no crescimento acadêmico e atividades atuais',
      events: [
        {
          title: 'Progresso Acadêmico',
          organization: 'UFAM - Engenharia de Produção',
          period: '2024 - Atual',
          description: '75% do curso concluído, previsão de formatura em 2026.',
          achievements: ['75% concluído', 'Disciplinas avançadas', 'Aplicação prática']
        },
        {
          title: 'Ministério de Música',
          organization: 'Igreja Local',
          period: '2024 - Atual',
          description: 'Voluntário no ministério de música de jovens.',
          achievements: ['Atividades musicais', 'Louvor da juventude', 'Organização']
        }
      ]
    }
  ]

  const getColorClasses = (color) => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        text: 'text-blue-800',
        accent: 'bg-blue-500',
        icon: 'text-white'
      },
      green: {
        bg: 'bg-green-50',
        border: 'border-green-200',
        text: 'text-green-800',
        accent: 'bg-green-500',
        icon: 'text-white'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-200',
        text: 'text-purple-800',
        accent: 'bg-purple-500',
        icon: 'text-white'
      },
      red: {
        bg: 'bg-red-50',
        border: 'border-red-200',
        text: 'text-red-800',
        accent: 'bg-red-500',
        icon: 'text-white'
      },
      orange: {
        bg: 'bg-orange-50',
        border: 'border-orange-200',
        text: 'text-orange-800',
        accent: 'bg-orange-500',
        icon: 'text-white'
      }
    }
    return colors[color] || colors.blue
  }

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Minha Trajetória</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Uma linha do tempo visual da minha jornada profissional e acadêmica, desde o início da graduação até os dias atuais.
          </p>
        </div>
        
        <div className="relative">
          {/* Linha vertical central - aumentada significativamente */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-blue-400 via-purple-400 to-orange-400 opacity-30" style={{ height: '2800px' }}></div>
          
          {timelineEvents.map((period, index) => {
            const IconComponent = period.icon
            const colorClasses = getColorClasses(period.color)
            const isLeft = index % 2 === 0
            
            return (
              <div key={index} className="relative" style={{ marginBottom: '480px', minHeight: '400px' }}>
                {/* Container principal */}
                <div className="flex items-center justify-center">
                  {/* Círculo central */}
                  <div className={`relative z-10 w-20 h-20 ${colorClasses.accent} rounded-full flex items-center justify-center shadow-lg border-4 border-white`}>
                    <IconComponent className={`w-8 h-8 ${colorClasses.icon}`} />
                  </div>
                  
                  {/* Ano */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-16 bg-white px-6 py-3 rounded-full shadow-md border border-slate-200 z-10">
                    <span className="font-bold text-slate-700 text-lg">{period.year}</span>
                  </div>
                  
                  {/* Conteúdo */}
                  <div className={`absolute top-0 ${isLeft ? 'right-1/2 pr-16' : 'left-1/2 pl-16'} w-96`}>
                    <div className={`${colorClasses.bg} ${colorClasses.border} border-2 rounded-xl p-8 shadow-lg`}>
                      <h3 className={`text-2xl font-bold ${colorClasses.text} mb-3`}>{period.title}</h3>
                      <p className="text-slate-600 text-sm mb-6">{period.description}</p>
                      
                      <div className="space-y-4">
                        {period.events.map((event, eventIndex) => (
                          <div key={eventIndex} className="bg-white rounded-lg p-5 shadow-sm">
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="font-semibold text-slate-800 text-base">{event.title}</h4>
                              <Badge variant="secondary" className="text-xs">
                                {event.period}
                              </Badge>
                            </div>
                            <p className="text-sm text-slate-600 mb-2 font-medium">{event.organization}</p>
                            <p className="text-sm text-slate-600 mb-4">{event.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {event.achievements.slice(0, 3).map((achievement, achIndex) => (
                                <Badge key={achIndex} variant="outline" className="text-xs">
                                  {achievement}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Placeholder para imagem */}
                  <div className={`absolute top-0 ${isLeft ? 'left-1/2 pl-16' : 'right-1/2 pr-16'} w-96`}>
                    <div className={`${colorClasses.bg} ${colorClasses.border} border-2 rounded-xl p-8 shadow-lg`} style={{ height: '280px' }}>
                      <div className="flex flex-col items-center justify-center h-full">
                        <IconComponent className={`w-16 h-16 ${colorClasses.text} mb-4 opacity-50`} />
                        <h4 className={`font-semibold ${colorClasses.text} text-center mb-2 text-lg`}>Imagem Representativa</h4>
                        <p className={`text-sm ${colorClasses.text} opacity-70 text-center`}>{period.title}</p>
                        <p className={`text-sm ${colorClasses.text} opacity-50 text-center mt-2`}>{period.year}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        {/* Legenda */}
        <div className="mt-20 bg-white rounded-xl p-8 shadow-lg">
          <h3 className="text-xl font-semibold text-slate-800 mb-6 text-center">Legenda</h3>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-slate-600 font-medium">Educação</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-green-500 rounded-full"></div>
              <span className="text-sm text-slate-600 font-medium">Experiência Profissional</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-slate-600 font-medium">Projetos Técnicos</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-red-500 rounded-full"></div>
              <span className="text-sm text-slate-600 font-medium">Trabalho Voluntário</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-slate-600 font-medium">Conquistas Atuais</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timeline

