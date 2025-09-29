import React from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Mail, Phone, MapPin, Download, ExternalLink, Github, Linkedin, Calendar, Award, Users, Code, Database, Settings, TrendingUp, BookOpen, Heart } from 'lucide-react'
import profileImage from './assets/images/profile_placeholder.png'
import Timeline from './components/Timeline.jsx'
import './App.css'

function App() {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  const skills = {
    technical: [
      { name: 'Python', level: 85, icon: Code },
      { name: 'IoT & Automação', level: 80, icon: Settings },
      { name: 'Excel Avançado', level: 90, icon: Database },
      { name: 'Análise de Dados', level: 85, icon: TrendingUp },
      { name: 'ISO 9001', level: 75, icon: Award },
      { name: 'Gestão de Projetos', level: 80, icon: Users }
    ],
    behavioral: [
      { name: 'Liderança', level: 85 },
      { name: 'Comunicação', level: 90 },
      { name: 'Aprendizado Rápido', level: 95 },
      { name: 'Organização', level: 90 },
      { name: 'Resiliência', level: 85 },
      { name: 'Trabalho em Equipe', level: 88 }
    ]
  }

  const experiences = [
    {
      company: 'Conipa – Grupo Vivara',
      period: 'Aproximadamente 2 anos',
      roles: ['Jovem Aprendiz (Tempos e Métodos)', 'Controle Documental', 'Auxiliar de Produção/Engenharia da Qualidade', 'Atuação no SGQ'],
      achievements: ['Auditoria ISO 9001 adiantada com sucesso', 'Certificação obtida antes da mudança de planta'],
      location: 'Polo Industrial de Manaus'
    },
    {
      company: 'Inovepro – Consultoria de Projetos',
      period: 'Março a Dezembro de 2020 (10 meses)',
      roles: ['Trainee Comercial'],
      achievements: ['Captação e qualificação de leads', 'Condução de reuniões com clientes', 'Desenvolvimento de habilidades de pré-venda'],
      location: 'Manaus, AM'
    }
  ]

  const projects = [
    {
      title: 'Robô de Trading para Criptomoedas',
      description: 'Sistema automatizado de operações com criptomoedas baseado em estratégias matemáticas usando Backtrader e dados históricos do Bitcoin.',
      technologies: ['Python', 'Backtrader', 'Yahoo Finance API', 'Análise Estatística'],
      results: 'Resultados consistentes em testes simulados com controle estatístico de performance.'
    },
    {
      title: 'Sistema IoT para Ar-Condicionados',
      description: 'Projeto de retrofit para eficiência energética em equipamentos antigos de climatização.',
      technologies: ['IoT', 'MQTT', 'Home Assistant', 'Sensores', 'Excel'],
      results: 'Monitoramento em tempo real de potência, tensão, corrente e fator de potência.'
    },
    {
      title: 'Projeto CNPq - Cadeia da Mandioca',
      description: 'Pesquisa sobre a cadeia produtiva da mandioca no interior do Amazonas.',
      technologies: ['Análise de Dados', 'Pesquisa de Campo', 'Relatórios Técnicos'],
      results: 'Coleta de dados em campo, análise econômica e desenvolvimento de artigos técnicos.'
    },
    {
      title: 'Instituto Sumaúma - ONG Socioambiental',
      description: 'Apoio técnico na estruturação de relatório anual e projeto para captação de recursos.',
      technologies: ['Gestão de Projetos', 'Comunicação', 'Redação Técnica'],
      results: 'Relatório anual consolidado e projeto técnico para editais públicos.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header/Navigation */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-sm border-b border-slate-200 z-50">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-800">Nicolas Guimarães</h1>
            <div className="hidden md:flex space-x-6">
              <button onClick={() => scrollToSection('about')} className="text-slate-600 hover:text-blue-600 transition-colors">Sobre</button>
              <button onClick={() => scrollToSection('timeline')} className="text-slate-600 hover:text-blue-600 transition-colors">Trajetória</button>
              <button onClick={() => scrollToSection('experience')} className="text-slate-600 hover:text-blue-600 transition-colors">Experiência</button>
              <button onClick={() => scrollToSection('projects')} className="text-slate-600 hover:text-blue-600 transition-colors">Projetos</button>
              <button onClick={() => scrollToSection('skills')} className="text-slate-600 hover:text-blue-600 transition-colors">Habilidades</button>
              <button onClick={() => scrollToSection('contact')} className="text-slate-600 hover:text-blue-600 transition-colors">Contato</button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="container mx-auto text-center">
          <div className="mb-8">
            <img 
              src={profileImage} 
              alt="Nicolas Guimarães" 
              className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-white shadow-lg"
            />
            <h1 className="text-5xl font-bold text-slate-800 mb-4">Nicolas Guimarães</h1>
            <h2 className="text-2xl text-blue-600 mb-4">Estudante de Engenharia de Produção | Especialista em Automação e IoT</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
              Transformando conhecimento técnico em impacto real através de tecnologia, análise de dados e gestão da qualidade
            </p>
            <div className="flex items-center justify-center text-slate-500 mb-8">
              <MapPin className="w-5 h-5 mr-2" />
              <span>Manaus, AM</span>
            </div>
            <div className="flex justify-center space-x-4">
              <Button onClick={() => scrollToSection('projects')} className="bg-blue-600 hover:bg-blue-700">
                Ver Projetos
              </Button>
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                <Download className="w-4 h-4 mr-2" />
                Baixar CV
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Sobre Mim</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-slate-600 mb-6">
                Sou estudante de Engenharia de Produção na UFAM e atuo de forma prática desde o início da graduação, 
                sempre buscando aplicar meu conhecimento técnico em situações reais. Já trabalhei em indústria, 
                consultoria, projetos de pesquisa, iniciativas voluntárias e tecnologia aplicada, como IoT e automação.
              </p>
              <p className="text-lg text-slate-600 mb-6">
                Tenho facilidade em aprender rápido, entender processos, desenvolver soluções técnicas e comunicar 
                ideias de forma clara. Sou movido por propósito e acredito que tecnologia, fé e educação são 
                ferramentas para transformar a vida das pessoas.
              </p>
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-4 text-slate-800">Personalidade ISTJ - O Inspetor</h3>
                <p className="text-slate-600">
                  Extremamente minucioso, leal ao dever, preciso e paciente. Esforço-me para garantir que tudo 
                  funcione como esperado, com foco em resultados tangíveis e mensuráveis.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="text-center p-4">
                <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-semibold text-slate-800">Autodidata</h4>
                <p className="text-sm text-slate-600">Aprendo sozinho o necessário para resolver problemas</p>
              </Card>
              <Card className="text-center p-4">
                <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h4 className="font-semibold text-slate-800">Resiliente</h4>
                <p className="text-sm text-slate-600">Encaro desafios com foco em solução</p>
              </Card>
              <Card className="text-center p-4">
                <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <h4 className="font-semibold text-slate-800">Conector</h4>
                <p className="text-sm text-slate-600">Transito entre áreas técnicas e comerciais</p>
              </Card>
              <Card className="text-center p-4">
                <Heart className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <h4 className="font-semibold text-slate-800">Propósito</h4>
                <p className="text-sm text-slate-600">Impacto real na vida das pessoas</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <div id="timeline">
        <Timeline />
      </div>

      {/* Education Section */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Formação Acadêmica</h2>
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl text-slate-800">Engenharia de Produção</CardTitle>
                    <CardDescription className="text-lg">Universidade Federal do Amazonas (UFAM)</CardDescription>
                  </div>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">Em andamento</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-600">Progresso do Curso</span>
                    <span className="text-sm font-medium text-slate-600">75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-slate-800">Principais Disciplinas</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Controle Estatístico de Processos</Badge>
                      <Badge variant="outline">Gestão da Qualidade</Badge>
                      <Badge variant="outline">Análise de Dados</Badge>
                      <Badge variant="outline">Automação e IoT</Badge>
                      <Badge variant="outline">Logística</Badge>
                      <Badge variant="outline">Projetos Sociais</Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-slate-800">Certificações</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Python & Automação</Badge>
                      <Badge variant="outline">ISO 9001</Badge>
                      <Badge variant="outline">Educação Financeira</Badge>
                      <Badge variant="outline">Soft Skills</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 px-6 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Experiência Profissional</h2>
          <div className="max-w-4xl mx-auto">
            {experiences.map((exp, index) => (
              <Card key={index} className="mb-8">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl text-slate-800">{exp.company}</CardTitle>
                      <CardDescription className="text-slate-600">{exp.location}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      <Calendar className="w-3 h-3 mr-1" />
                      {exp.period}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-slate-800">Funções Exercidas</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.roles.map((role, roleIndex) => (
                        <Badge key={roleIndex} variant="outline">{role}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-slate-800">Principais Conquistas</h4>
                    <ul className="list-disc list-inside text-slate-600 space-y-1">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-6 bg-slate-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Projetos Técnicos</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-800">{project.title}</CardTitle>
                  <CardDescription className="text-slate-600">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-slate-800">Tecnologias</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-slate-800">Resultados</h4>
                    <p className="text-slate-600 text-sm">{project.results}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-6 bg-white">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Habilidades</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-slate-800">Habilidades Técnicas</h3>
              <div className="space-y-6">
                {skills.technical.map((skill, index) => {
                  const IconComponent = skill.icon
                  return (
                    <div key={index} className="flex items-center space-x-4">
                      <IconComponent className="w-6 h-6 text-blue-600" />
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-slate-800">{skill.name}</span>
                          <span className="text-sm text-slate-600">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-8 text-slate-800">Habilidades Comportamentais</h3>
              <div className="space-y-6">
                {skills.behavioral.map((skill, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <Users className="w-6 h-6 text-green-600" />
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-slate-800">{skill.name}</span>
                        <span className="text-sm text-slate-600">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Work Section */}
      <section className="py-16 px-6 bg-slate-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-slate-800">Atividades Voluntárias</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <Heart className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <CardTitle className="text-xl text-slate-800">Ministério de Música</CardTitle>
                <CardDescription>Igreja Local - Atuação atual</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">Voluntário no ministério de música de jovens, contribuindo para louvor, organização e suporte espiritual.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-xl text-slate-800">CNIB Design</CardTitle>
                <CardDescription>Igreja Local - Experiência passada</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">Suporte visual ao ensino bíblico, criação de logotipos, faixas e materiais didáticos.</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <Settings className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle className="text-xl text-slate-800">Instituto Sumaúma</CardTitle>
                <CardDescription>ONG Socioambiental - 8 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">Apoio técnico na estruturação de relatórios e projetos para captação de recursos.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 bg-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12 text-slate-800">Entre em Contato</h2>
          <div className="max-w-2xl mx-auto">
            <p className="text-lg text-slate-600 mb-8">
              Estou sempre aberto a novas oportunidades e colaborações. Vamos conversar sobre como posso contribuir para o seu projeto!
            </p>
            <div className="flex justify-center space-x-8 mb-8">
              <div className="flex items-center space-x-2 text-slate-600">
                <Mail className="w-5 h-5" />
                <span>nicolas@email.com</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600">
                <Phone className="w-5 h-5" />
                <span>(92) 99999-9999</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600">
                <MapPin className="w-5 h-5" />
                <span>Manaus, AM</span>
              </div>
            </div>
            <div className="flex justify-center space-x-4">
              <Button variant="outline" size="lg">
                <Github className="w-5 h-5 mr-2" />
                GitHub
              </Button>
              <Button variant="outline" size="lg">
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </Button>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Mail className="w-5 h-5 mr-2" />
                Enviar Email
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-slate-800 text-white">
        <div className="container mx-auto text-center">
          <p>&copy; 2024 Nicolas Guimarães. Todos os direitos reservados.</p>
          <p className="text-slate-400 mt-2">Desenvolvido com React e Tailwind CSS</p>
        </div>
      </footer>
    </div>
  )
}

export default App

