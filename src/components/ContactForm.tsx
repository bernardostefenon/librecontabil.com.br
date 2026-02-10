import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { Mail, Phone, User, MessageSquare, Building2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

/**
 * Componente: Formulário de Contato
 * Design: Minimalismo Corporativo - campos limpos com ícones
 * Validação: Email e campos obrigatórios
 * Feedback: Toast notifications após envio
 */

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const submitMutation = trpc.contact.submit.useMutation();

  const services = [
    "Contabilidade",
    "Folha de Pagamento",
    "Escrita Fiscal",
    "Consultoria Tributária",
    "BPO Financeiro",
    "Emissão de Certificado Digital",
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Por favor, insira seu nome");
      return false;
    }
    if (!formData.email.trim()) {
      toast.error("Por favor, insira seu email");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error("Por favor, insira um email válido");
      return false;
    }
    if (!formData.phone.trim()) {
      toast.error("Por favor, insira seu telefone");
      return false;
    }
    if (!formData.service) {
      toast.error("Por favor, selecione um serviço");
      return false;
    }
    if (!formData.message.trim()) {
      toast.error("Por favor, insira uma mensagem");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await submitMutation.mutateAsync({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company || undefined,
        service: formData.service,
        message: formData.message,
      });

      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");

      // Limpar formulário
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
      });
    } catch (error) {
      toast.error("Erro ao enviar mensagem. Tente novamente.");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Nome */}
      <div className="relative">
        <label className="block text-sm font-semibold text-[#001F3F] mb-2">
          Nome Completo *
        </label>
        <div className="relative">
          <User className="absolute left-3 top-3 w-5 h-5 text-[#10B981] pointer-events-none" />
          <Input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Seu nome"
            className="pl-10 border-gray-300 focus:border-[#10B981] focus:ring-[#10B981]"
          />
        </div>
      </div>

      {/* Email */}
      <div className="relative">
        <label className="block text-sm font-semibold text-[#001F3F] mb-2">
          Email *
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-3 w-5 h-5 text-[#10B981] pointer-events-none" />
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="seu.email@empresa.com"
            className="pl-10 border-gray-300 focus:border-[#10B981] focus:ring-[#10B981]"
          />
        </div>
      </div>

      {/* Telefone */}
      <div className="relative">
        <label className="block text-sm font-semibold text-[#001F3F] mb-2">
          Telefone *
        </label>
        <div className="relative">
          <Phone className="absolute left-3 top-3 w-5 h-5 text-[#10B981] pointer-events-none" />
          <Input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(11) 99999-9999"
            className="pl-10 border-gray-300 focus:border-[#10B981] focus:ring-[#10B981]"
          />
        </div>
      </div>

      {/* Empresa */}
      <div className="relative">
        <label className="block text-sm font-semibold text-[#001F3F] mb-2">
          Empresa
        </label>
        <div className="relative">
          <Building2 className="absolute left-3 top-3 w-5 h-5 text-[#10B981] pointer-events-none" />
          <Input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Nome da sua empresa"
            className="pl-10 border-gray-300 focus:border-[#10B981] focus:ring-[#10B981]"
          />
        </div>
      </div>

      {/* Serviço */}
      <div>
        <label className="block text-sm font-semibold text-[#001F3F] mb-2">
          Serviço de Interesse *
        </label>
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 bg-white text-gray-700"
        >
          <option value="">Selecione um serviço</option>
          {services.map((svc) => (
            <option key={svc} value={svc}>
              {svc}
            </option>
          ))}
        </select>
      </div>

      {/* Mensagem */}
      <div className="relative">
        <label className="block text-sm font-semibold text-[#001F3F] mb-2">
          Mensagem *
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-[#10B981] pointer-events-none" />
          <Textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Descreva sua necessidade ou dúvida..."
            className="pl-10 border-gray-300 focus:border-[#10B981] focus:ring-[#10B981] min-h-32 resize-none"
          />
        </div>
      </div>

      {/* Botão de Envio */}
      <Button
        type="submit"
        disabled={submitMutation.isPending}
        className="w-full bg-[#10B981] hover:bg-[#0a9d6f] text-white font-semibold py-3 rounded-lg transition-all duration-300"
      >
        {submitMutation.isPending ? (
          <span className="flex items-center gap-2">
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Enviando...
          </span>
        ) : (
          "Enviar Solicitação"
        )}
      </Button>

      <p className="text-xs text-gray-500 text-center">
        * Campos obrigatórios. Responderemos em até 24 horas.
      </p>
    </form>
  );
}
