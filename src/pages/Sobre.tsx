import {
  Info,
  Target,
  Brain,
  Code,
  Shield,
  AlertTriangle,
  Github,
  Lightbulb,
  BookOpen,
  Mail,
  GraduationCap,
} from "lucide-react";

export function Sobre() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
        <Info className="h-12 w-12 text-blue-500" />
        <div>
          <h1 className="text-4xl font-bold text-slate-100">Sobre o Projeto</h1>
          <p className="text-slate-400 mt-2">
            CyberSim — Simulador de Ataques DDoS e Vulnerabilidades
          </p>
        </div>
      </div>

      {/* Idealizador */}
      <section className="bg-slate-950 border border-slate-800 rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <Brain className="h-8 w-8 text-green-500" />
          <h2 className="text-2xl font-bold text-slate-100">Idealizador</h2>
        </div>

        <div className="flex items-start gap-4 p-6 bg-slate-900/50 rounded-lg border border-slate-800">
          <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
            <GraduationCap className="text-green-400" size={32} />
          </div>
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-green-400">TaylorReis-lab</h3>
            <p className="text-slate-300 leading-relaxed">
              <strong>Desenvolvedor Full Stack</strong> e{" "}
              <strong>Estudante de Cibersegurança</strong>. Meus estudos são
              focados em melhor performar em diversas áreas relacionadas à
              segurança da informação, incluindo segurança ofensiva, análise de
              vulnerabilidades, testes de penetração, infraestrutura de redes e
              defesa cibernética.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Este projeto nasceu da necessidade de criar um ambiente
              educacional prático para demonstrar e entender ataques DDoS de
              forma segura e controlada, unindo meus conhecimentos em
              desenvolvimento full stack com minha pesquisa em segurança.
            </p>

            <div className="p-4 bg-yellow-900/20 border border-yellow-700/40 rounded-lg">
              <p className="text-yellow-200/90 text-sm leading-relaxed">
                <strong className="text-yellow-400">📌 Nota Importante:</strong>{" "}
                A lógica e arquitetura deste sistema já existiam em meus estudos
                pessoais há algum tempo, porém{" "}
                <strong>nunca foram divulgados publicamente</strong>. Este é o
                primeiro projeto onde compartilho parte da minha pesquisa e
                conhecimento na área de segurança ofensiva.
              </p>
            </div>

            <a
              href="https://github.com/TaylorReis-lab"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
            >
              <Github size={16} />
              <span className="font-mono text-sm">
                github.com/TaylorReis-lab
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Continuidade dos Estudos */}
      <section className="bg-slate-950 border border-slate-800 rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="h-8 w-8 text-purple-500" />
          <h2 className="text-2xl font-bold text-slate-100">
            Continuidade dos Estudos
          </h2>
        </div>

        <div className="space-y-4">
          <p className="text-slate-300 leading-relaxed">
            Este projeto é{" "}
            <strong className="text-purple-400">apenas o começo</strong>. Os
            estudos e pesquisas nesta área continuam constantemente, sempre
            buscando entender novas técnicas de ataque e defesa. A
            cibersegurança é um campo em constante evolução, e o aprendizado é
            contínuo e nunca para.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Atualmente os estudos estão focados em:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              "Análise de tráfego e detecção de anomalias",
              "Engenharia reversa de malware",
              "Testes de penetração (Pentest)",
              "Hardening de servidores e infraestrutura",
              "Forense digital e resposta a incidentes",
              "Segurança em aplicações web (OWASP)",
              "Redes e protocolos de comunicação",
              "Automação de segurança com scripts",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 bg-purple-900/10 border border-purple-500/20 rounded-lg"
              >
                <div className="w-2 h-2 bg-purple-500 rounded-full shrink-0"></div>
                <span className="text-slate-300 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Propósito */}
      <section className="bg-slate-950 border border-slate-800 rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="h-8 w-8 text-yellow-500" />
          <h2 className="text-2xl font-bold text-slate-100">
            Por que este projeto existe?
          </h2>
        </div>

        <div className="space-y-4">
          <p className="text-slate-300 leading-relaxed">
            O CyberSim foi criado com{" "}
            <strong className="text-yellow-400">cunho 100% educacional</strong>.
            O objetivo principal é servir como uma ferramenta de aprendizado
            para quem deseja entender como ataques DDoS funcionam na prática,
            sem precisar comprometer sistemas reais.
          </p>

          <div className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg border border-slate-800">
            <Target className="h-6 w-6 text-red-500 shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-red-400 mb-2">
                Objetivos
              </h3>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>
                    Educar estudantes e profissionais sobre técnicas de ataque
                    DDoS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>
                    Demonstrar vulnerabilidades comuns em sistemas web
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>Fornecer um ambiente seguro e isolado para testes</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>
                    Integrar ferramentas reais (BoNeSi) com interface moderna
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span>
                    Criar conscientização sobre a importância de defesas
                    anti-DDoS
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* O que é */}
      <section className="bg-slate-950 border border-slate-800 rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <Code className="h-8 w-8 text-blue-500" />
          <h2 className="text-2xl font-bold text-slate-100">
            O que é CyberSim?
          </h2>
        </div>

        <div className="space-y-4 text-slate-300 leading-relaxed">
          <p>
            <strong className="text-slate-100">CyberSim</strong> é um{" "}
            <span className="text-blue-400">
              laboratório educacional completo
            </span>{" "}
            que permite simular e executar ataques DDoS (Distributed Denial of
            Service) em um ambiente controlado. O projeto integra a ferramenta{" "}
            <span className="text-green-400 font-semibold">
              BoNeSi (Botnet Simulator)
            </span>{" "}
            criada por Markus-Go, com uma interface web moderna.
          </p>

          <div className="bg-blue-900/20 border border-blue-500/30 p-6 rounded-lg">
            <h4 className="text-blue-400 font-bold mb-3 flex items-center gap-2">
              <Shield size={20} />
              Componentes Principais
            </h4>
            <ul className="space-y-3 text-slate-300">
              <li>
                <strong className="text-blue-300">
                  Terminal BoNeSi Interativo:
                </strong>{" "}
                Execute comandos de ataque com validação de tipos e IPs em tempo
                real.
              </li>
              <li>
                <strong className="text-blue-300">
                  Dashboard de Monitoramento:
                </strong>{" "}
                Visualize ataques com gráficos de bandwidth, IPs de origem e
                estatísticas.
              </li>
              <li>
                <strong className="text-blue-300">Logs Detalhados:</strong>{" "}
                Análise profunda de cada ataque com pacotes, erros, protocolos e
                duração.
              </li>
              <li>
                <strong className="text-blue-300">Containers Docker:</strong>{" "}
                Ambiente isolado com servidor Nginx que pode ser derrubado por
                ataques reais.
              </li>
              <li>
                <strong className="text-blue-300">
                  Banco de Dados Vulnerável:
                </strong>{" "}
                Demonstração prática de SQL Injection para fins educacionais.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Público-Alvo */}
      <section className="bg-slate-950 border border-slate-800 rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <Target className="h-8 w-8 text-purple-500" />
          <h2 className="text-2xl font-bold text-slate-100">
            Para Quem é Este Projeto?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-purple-900/10 border border-purple-500/30 rounded-lg">
            <h4 className="text-purple-400 font-bold mb-2">
              Estudantes de Segurança
            </h4>
            <p className="text-slate-400 text-sm">
              Aprenda na prática como funcionam ataques DDoS e vulnerabilidades
              web
            </p>
          </div>
          <div className="p-4 bg-blue-900/10 border border-blue-500/30 rounded-lg">
            <h4 className="text-blue-400 font-bold mb-2">Pentesters</h4>
            <p className="text-slate-400 text-sm">
              Teste ferramentas de stress testing e identifique vulnerabilidades
            </p>
          </div>
          <div className="p-4 bg-green-900/10 border border-green-500/30 rounded-lg">
            <h4 className="text-green-400 font-bold mb-2">SysAdmins</h4>
            <p className="text-slate-400 text-sm">
              Entenda como proteger servidores contra ataques distribuídos
            </p>
          </div>
          <div className="p-4 bg-yellow-900/10 border border-yellow-500/30 rounded-lg">
            <h4 className="text-yellow-400 font-bold mb-2">Pesquisadores</h4>
            <p className="text-slate-400 text-sm">
              Ambiente controlado para pesquisa em mitigação de DDoS
            </p>
          </div>
        </div>
      </section>

      {/* Tecnologias */}
      <section className="bg-slate-950 border border-slate-800 rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <Code className="h-8 w-8 text-cyan-500" />
          <h2 className="text-2xl font-bold text-slate-100">
            Stack Tecnológica
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-blue-400 font-bold mb-3">Frontend</h4>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>
                  <strong>React 19:</strong> Biblioteca UI
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span>
                  <strong>TypeScript:</strong> Type-safety
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>
                  <strong>Vite:</strong> Build tool
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span>
                  <strong>Tailwind CSS:</strong> Estilização
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>
                  <strong>Recharts:</strong> Gráficos interativos
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>
                  <strong>React Router:</strong> Navegação SPA
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-green-400 font-bold mb-3">
              Backend & Infraestrutura
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>
                  <strong>Docker & Compose:</strong> Containerização
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                <span>
                  <strong>Nginx Alpine:</strong> Servidor alvo
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span>
                  <strong>BoNeSi:</strong> Motor DDoS (Linguagem C)
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span>
                  <strong>Bash:</strong> Scripts de ataque
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                <span>
                  <strong>Context API:</strong> Estado global
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 p-4 bg-slate-900/50 rounded-lg border border-slate-800">
          <p className="text-sm text-slate-400 leading-relaxed">
            <span className="text-blue-400 font-semibold">
              Sobre o desenvolvimento:
            </span>{" "}
            O frontend foi desenvolvido com assistência de IA para deixar a
            interface mais moderna e polida, porém{" "}
            <strong className="text-green-400">TaylorReis-lab</strong> também se
            envolveu diretamente no frontend, a IA apenas deixou tudo mais
            moderno visualmente. Toda a lógica de negócio, arquitetura do
            sistema, integração com BoNeSi, estrutura de containers Docker e o
            conceito completo do projeto foram idealizados e implementados por{" "}
            <strong className="text-green-400">TaylorReis-lab</strong>.
          </p>
        </div>
      </section>

      {/* Aviso Legal */}
      <section className="bg-yellow-900/20 border border-yellow-700/50 rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="h-8 w-8 text-yellow-500" />
          <h2 className="text-2xl font-bold text-yellow-400">⚠️ Aviso Legal</h2>
        </div>

        <div className="space-y-4 text-yellow-100">
          <p className="leading-relaxed">
            Este projeto é{" "}
            <strong>EXCLUSIVAMENTE para fins EDUCACIONAIS e de PESQUISA</strong>{" "}
            em ambientes controlados. O uso para ataques não autorizados é{" "}
            <strong className="text-red-400">ILEGAL</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-900/30 border border-red-500/30 p-4 rounded-lg">
              <h4 className="text-red-400 font-bold mb-2">❌ Proibido</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Ataques contra sistemas públicos ou de terceiros</li>
                <li>Uso contra infraestrutura não autorizada</li>
                <li>Distribuição com intenção maliciosa</li>
                <li>Violação de leis cibernéticas</li>
              </ul>
            </div>
            <div className="bg-green-900/30 border border-green-500/30 p-4 rounded-lg">
              <h4 className="text-green-400 font-bold mb-2">✅ Permitido</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Testes em laboratórios pessoais isolados</li>
                <li>Ambientes com autorização explícita</li>
                <li>Pesquisa acadêmica supervisionada</li>
                <li>Treinamento em segurança cibernética</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Créditos */}
      <section className="bg-slate-950 border border-slate-800 rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <Github className="h-8 w-8 text-slate-400" />
          <h2 className="text-2xl font-bold text-slate-100">Créditos</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-green-900/10 border border-green-500/30 rounded-lg">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
              <Github className="text-green-400" size={24} />
            </div>
            <div>
              <h4 className="text-green-400 font-bold text-lg">
                TaylorReis-lab
              </h4>
              <p className="text-slate-400 text-sm mb-1">
                Idealizador, Arquiteto e Desenvolvedor
              </p>
              <p className="text-slate-300 text-sm">
                Responsável pelo conceito, lógica, arquitetura, integração com
                BoNeSi, containers Docker e participação no desenvolvimento do
                frontend.
              </p>
              <a
                href="https://github.com/TaylorReis-lab"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 text-green-400 hover:text-green-300 transition-colors text-sm"
              >
                <Github size={14} />
                github.com/TaylorReis-lab
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-red-900/10 border border-red-500/30 rounded-lg">
            <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
              <Shield className="text-red-400" size={24} />
            </div>
            <div>
              <h4 className="text-red-400 font-bold text-lg">
                Markus-Go (BoNeSi)
              </h4>
              <p className="text-slate-400 text-sm mb-1">
                Criador do BoNeSi - Botnet Simulator
              </p>
              <p className="text-slate-300 text-sm">
                BoNeSi é uma ferramenta escrita em C que simula tráfego de rede
                de botnets reais para testes de resiliência de servidores.
              </p>
              <a
                href="https://github.com/Markus-Go/bonesi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 text-red-400 hover:text-red-300 transition-colors text-sm"
              >
                <Github size={14} />
                github.com/Markus-Go/bonesi
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
