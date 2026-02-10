import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";
import {
  BarChart3,
  FileText,
  Users,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Design Philosophy: Minimalismo Corporativo Moderno
 * - Cores: Azul Marinho (#001F3F) + Verde Esmeralda (#10B981)
 * - Tipografia: Poppins (títulos) + Inter (corpo)
 * - Layout: Seções assimétrica com whitespace generoso
 * - Animações: Fade-in ao scroll, slide-up para cards
 */

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      icon: FileText,
      title: "Contabilidade",
      description:
        "Gestão contábil completa com conformidade fiscal e relatórios estratégicos para tomada de decisão.",
    },
    {
      icon: Users,
      title: "Folha de Pagamento",
      description:
        "Processamento de folha de pagamento seguro, com cálculos precisos e conformidade trabalhista.",
    },
    {
      icon: BarChart3,
      title: "Escrita Fiscal",
      description:
        "Registro fiscal preciso e atualizado, garantindo conformidade com obrigações fiscais federais.",
    },
    {
      icon: TrendingUp,
      title: "Consultoria Tributária",
      description:
        "Estratégias tributárias otimizadas para reduzir carga fiscal e maximizar resultados empresariais.",
    },
    {
      icon: CheckCircle,
      title: "BPO Financeiro",
      description:
        "Terceirização de processos financeiros com eficiência operacional e redução de custos.",
    },
    {
      icon: FileText,
      title: "Emissão de Certificado Digital",
      description:
        "Emissão e renovação de certificados digitais para assinatura eletrônica e segurança de transações.",
    },

  ];

  const benefits = [
    "Conformidade fiscal garantida",
    "Redução de custos operacionais",
    "Relatórios estratégicos detalhados",
    "Suporte especializado",
    "Tecnologia moderna e segura",
    "Equipe experiente e dedicada",
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-md py-2"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663328634059/PEndzFURFtJFfxnG.png"
              alt="Libre Logo"
              className="h-12 w-auto"
            />
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={scrollToServices}
              className="text-[#001F3F] hover:bg-[#10B981] hover:text-white transition-colors"
            >
              Serviços
            </Button>
            <Button
              onClick={scrollToContact}
              className="bg-[#10B981] hover:bg-[#0a9d6f] text-white"
            >
              Contato
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/l6pqSIBmnrF08TbbS8VKOw/sandbox/8jD7Ls1dm45gbI0PeicYou-img-1_1770677378000_na1fn_aGVyby1iYWNrZ3JvdW5k.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbDZwcVNJQm1uckYwOFRiYlM4VktPdy9zYW5kYm94LzhqRDdMczFkbTQ1Z2JJMFBlaWNZb3UtaW1nLTFfMTc3MDY3NzM3ODAwMF9uYTFmbl9hR1Z5YnkxaVlXTnJaM0p2ZFc1ay5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=rAQN7jKtRjZR3nuoNeeGiGazZx~P168L1TKE8oUx73S6ZZ01Jdd38BGsZsxXiFTBb06qTdT9f7o9vfQ0hkyFPZhiayi-0~ZBtm38ZeiiLm~2qxBu0~QKw5ZImla0Jj-rldYxNCzPJksE8OeY1Ah4uYGXn-wladqR-6XYOolX41vRXIXgZ6udUPS2S3~pQSDSgmhnwvdUnJ4P1Xk2IvGYJAHWQKGfdnr3syCXDhviwcucrtNCDYlQloCQMV1Um5cnugfV3pH7Lsdr1kJsgcr0Z0RZGm9qg0f6yr14e6n-nEqhFVUNcExQ655aZIP4mwbSq8Pa8PjycIeY1c4iMZZd6Q__')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-[#001F3F] leading-tight">
                Seu parceiro para soluções confiáveis
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">
                Assessoria e contabilidade profissional para empresas que desejam crescer com segurança fiscal e eficiência operacional.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-[#10B981] hover:bg-[#0a9d6f] text-white font-semibold"
              >
                Solicitar Orçamento
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                onClick={scrollToServices}
                size="lg"
                variant="outline"
                className="border-[#001F3F] text-[#001F3F] hover:bg-[#001F3F] hover:text-white"
              >
                Conhecer Serviços
              </Button>
            </div>

            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-[#001F3F]">250+</p>
                <p className="text-sm text-gray-600">Empresas Atendidas</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#10B981]">35+</p>
                <p className="text-sm text-gray-600">Anos de Experiência</p>
              </div>
            </div>
          </div>

            {/* Right side - Logo decorative */}
          <div className="hidden lg:flex items-center justify-center">
            <img
              src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663328634059/JCKzoRcOUbrgpHLS.png"
              alt="Libre Logo"
              className="h-64 w-auto opacity-90"
            />
          </div>
        </div>
      </section>

      {/* About Company Section */}
      <section className="py-16 bg-gradient-to-r from-[#001F3F]/5 to-[#10B981]/5">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-[#001F3F] text-3xl font-bold">Sobre a Libre</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              A Libre Assessoria e Contabilidade é resultado da fusão de duas empresas familiares consolidadas, cada uma com mais de 35 anos de atuação no mercado contábil e tributário. Essa união estratégica combina experiência, expertise e valores compartilhados, gerando ainda mais valor para nossos clientes.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Com uma trajetória sólida e reconhecida, oferecemos soluções contábeis e de consultoria que refletem décadas de dedicação, inovação e comprometimento com o sucesso de nossos clientes. Somos parceiros de confiança para empresas que buscam crescimento sustentável e segurança fiscal.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services-section" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="text-[#001F3F] mb-4">Nossos Serviços</h2>
            <p className="text-lg text-gray-600">
              Oferecemos soluções contábeis completas e personalizadas para diferentes tipos de negócios.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-0 bg-white w-48 animate-slide-up"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#001F3F] rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#001F3F] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-[#001F3F] mb-8 text-center">Por Que Escolher a Libre?</h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-6 h-6 bg-[#10B981] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-gray-700 font-medium">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Values Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-[#001F3F] text-center mb-16">Nossa Missão e Valores</h2>
            
            {/* Mission */}
            <div className="mb-16 p-8 bg-gradient-to-r from-[#001F3F]/5 to-[#10B981]/5 rounded-lg border border-[#10B981]/20">
              <h3 className="text-2xl font-bold text-[#001F3F] mb-4">Missão</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Garantir orientação para conformidade legal e trazer clareza e soluções para gestão dos riscos contábeis e financeiros dos clientes.
              </p>
            </div>

            {/* Values */}
            <div>
              <h3 className="text-2xl font-bold text-[#001F3F] mb-8 text-center">Valores</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "Excelência", description: "Compromisso com a qualidade em cada serviço prestado" },
                  { title: "Inovação", description: "Adoção de tecnologias e processos modernos" },
                  { title: "Profissionalismo", description: "Expertise e dedicação em todas as atividades" },
                  { title: "Relacionamento", description: "Construção de parcerias sólidas e duradouras" },
                  { title: "Prosperidade", description: "Contribuição para o crescimento dos clientes" },
                  { title: "Transparência", description: "Comunicação clara e honesta em todas as relações" },
                ].map((value, index) => (
                  <div
                    key={index}
                    className="p-6 bg-gradient-to-r from-[#001F3F]/5 to-[#10B981]/5 rounded-lg border border-[#10B981]/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <h4 className="text-lg font-semibold text-[#001F3F] mb-2">{value.title}</h4>
                    <p className="text-gray-700">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact-section" className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-[#001F3F] mb-4">Solicite Seu Orçamento</h2>
              <p className="text-lg text-gray-600">
                Preencha o formulário abaixo e nossa equipe entrará em contato para discutir as melhores soluções para sua empresa.
              </p>
            </div>
            <Card className="p-8 border-0 shadow-lg">
              <ContactForm />
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#001F3F] to-[#001F3F]/80">
        <div className="container text-center space-y-8">
          <h2 className="text-white">Precisa de Ajuda Imediata?</h2>
          <p className="text-xl text-gray-100 max-w-2xl mx-auto">
            Entre em contato conosco por telefone ou email para uma consulta rápida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+5554996905819"
              className="inline-flex items-center gap-2 bg-[#10B981] hover:bg-[#0a9d6f] text-white font-semibold py-3 px-6 rounded-lg transition-all"
            >
              <Phone className="w-5 h-5" />
              (54) 9 9690-5819
            </a>
            <a
              href="mailto:libre@librecontabil.com.br"
              className="inline-flex items-center gap-2 border-2 border-[#10B981] text-[#10B981] hover:bg-[#10B981] hover:text-white font-semibold py-3 px-6 rounded-lg transition-all"
            >
              <Mail className="w-5 h-5" />
              libre@librecontabil.com.br
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#001F3F] text-white py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <img
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663328634059/PEndzFURFtJFfxnG.png"
                alt="Libre Logo"
                className="h-20 w-auto mb-4"
              />
              <p className="text-gray-300">
                Assessoria e contabilidade profissional para empresas que desejam crescer com segurança.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[#10B981]">Serviços</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-[#10B981] transition">Contabilidade</a></li>
                <li><a href="#" className="hover:text-[#10B981] transition">Folha de Pagamento</a></li>
                <li><a href="#" className="hover:text-[#10B981] transition">Escrita Fiscal</a></li>
                <li><a href="#" className="hover:text-[#10B981] transition">Consultoria Tributária</a></li>
                <li><a href="#" className="hover:text-[#10B981] transition">BPO Financeiro</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[#10B981]">Contato</h4>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#10B981]" />
                  <span>(54) 9 9690-5819</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#10B981]" />
                  <span>libre@librecontabil.com.br</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#10B981] mt-1" />
                  <span>Serafina Corrêa/RS</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Libre Assessoria e Contabilidade. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/5554996905819?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20dos%20servi%C3%A7os%20da%20Libre."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] hover:bg-[#1fb354] text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50 flex items-center justify-center group"
        title="Enviar mensagem via WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-16 bg-[#25D366] text-white px-4 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
          Fale conosco
        </span>
      </a>
    </div>
  );
}
