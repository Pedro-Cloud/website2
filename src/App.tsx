import { useState } from 'react';
import { 
  ShieldCheck, 
  Leaf, 
  Wind, 
  MessageCircle, 
  Star, 
  ChevronDown, 
  Sofa,
  Bed,
  Car,
  CheckCircle2,
  Clock,
  ThumbsUp,
  MapPin
} from 'lucide-react';

export default function App() {
  const whatsappNumber = "5511983404617"; // Placeholder
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de um orçamento gratuito para higienização.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div className="border-b border-blue-100 py-4">
        <button 
          className="flex justify-between items-center w-full text-left font-semibold text-slate-800 hover:text-blue-600 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{question}</span>
          <ChevronDown className={`w-5 h-5 text-blue-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        {isOpen && <p className="mt-3 text-slate-600 leading-relaxed">{answer}</p>}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Floating WhatsApp Button */}
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 hover:scale-110 transition-all z-50 flex items-center justify-center animate-bounce"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </a>

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-blue-700 font-bold text-2xl tracking-tight">
            <Wind className="w-8 h-8" />
            Higielim
          </div>
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-md"
          >
            <MessageCircle className="w-5 h-5" />
            Orçamento Rápido
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-slate-100 pt-16 pb-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-sm font-semibold">
              <Star className="w-4 h-4 fill-current text-yellow-500" />
              Avaliados com 5 estrelas
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Renove seus estofados e <span className="text-blue-600">proteja a saúde</span> da sua família.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
              Elimine ácaros, fungos e manchas difíceis com nossa tecnologia alemã de extração. Secagem rápida e produtos 100% seguros para bebês e pets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <MessageCircle className="w-6 h-6" />
                Quero um Orçamento Grátis
              </a>
            </div>
            <div className="flex items-center gap-6 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-1.5"><ShieldCheck className="w-5 h-5 text-blue-500"/> Garantia de Qualidade</div>
              <div className="flex items-center gap-1.5"><Clock className="w-5 h-5 text-blue-500"/> Atendimento Rápido</div>
            </div>
          </div>
          <div className="relative">
            {/* Decorative blob */}
            <div className="absolute inset-0 bg-blue-200 rounded-full blur-3xl opacity-50 transform translate-x-10 translate-y-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&q=80&w=800" 
              alt="Família feliz em um sofá limpo" 
              className="relative z-10 rounded-2xl shadow-2xl border-4 border-white object-cover h-[500px] w-full"
              referrerPolicy="no-referrer"
            />
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl z-20 flex items-center gap-4 border border-slate-100">
              <div className="bg-green-100 p-3 rounded-full text-green-600">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-slate-800">100% Seguro</p>
                <p className="text-sm text-slate-500">Para pets e bebês</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
              <Wind className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">Tecnologia Alemã</h3>
              <p className="text-slate-600">Equipamentos de alta sucção que removem a sujeira das camadas mais profundas do tecido.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
              <Leaf className="w-12 h-12 text-green-500 mb-6" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">Eco-Friendly</h3>
              <p className="text-slate-600">Produtos biodegradáveis, hipoalergênicos e totalmente seguros para sua família e animais.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
              <Clock className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-bold text-slate-800 mb-3">Secagem Rápida</h3>
              <p className="text-slate-600">Processo otimizado que permite o uso do seu estofado em poucas horas após a limpeza.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Especialistas em Saúde e Conforto</h2>
            <p className="text-lg text-slate-600">Nossos serviços vão além da estética. Focamos em eliminar agentes causadores de alergias.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sofa, title: "Sofás e Poltronas", desc: "Remoção profunda de sujeira e odores. Volte a ter orgulho de receber visitas." },
              { icon: Bed, title: "Colchões", desc: "Eliminação de ácaros e bactérias. Melhore a qualidade do seu sono e evite alergias." },
              { icon: CheckCircle2, title: "Tapetes", desc: "Limpeza profunda que revitaliza as cores e remove poeira sem danificar as fibras." },
              { icon: Car, title: "Interior de Veículos", desc: "Bancos e teto higienizados. Sinta o cheiro de carro novo novamente." }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
                <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors">
              Agendar Serviço <ChevronDown className="w-4 h-4 -rotate-90" />
            </a>
          </div>
        </div>
      </section>

      {/* Processo */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-16">Como Funciona Nossa Mágica</h2>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-blue-100 -translate-y-1/2 z-0"></div>
            
            {[
              { step: "1", title: "Inspeção e Aspiração", desc: "Análise do tecido e remoção de toda sujeira sólida superficial." },
              { step: "2", title: "Ação Biodegradável", desc: "Aplicação de produto específico para quebrar moléculas de sujeira e manchas." },
              { step: "3", title: "Extração Profunda", desc: "Uso de máquina alemã para sugar a sujeira dissolvida junto com a água." },
              { step: "4", title: "Finalização", desc: "Desodorização e processo de secagem rápida. Pronto em horas!" }
            ].map((item, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center bg-white">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-lg border-4 border-white">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prova Social */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <ThumbsUp className="w-12 h-12 mx-auto mb-4 text-blue-200" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Mais de 5.000 famílias respirando melhor</h2>
            <p className="text-blue-100 text-lg">Veja o que dizem nossos clientes satisfeitos.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Mariana S.", role: "Mãe do Leo (2 anos)", text: "Incrível! O sofá ficou parecendo novo e o cheirinho é maravilhoso. Fiquei muito tranquila por saber que os produtos não fazem mal pro meu bebê." },
              { name: "Carlos E.", role: "Tutor de 2 Gatos", text: "Tinha manchas de xixi no colchão que eu achava que nunca mais sairiam. A Higielim resolveu em 1 hora. Recomendo de olhos fechados!" },
              { name: "Ana P.", role: "Alérgica", text: "Minhas crises de rinite diminuíram drasticamente depois que higienizaram meus tapetes e o sofá. O equipamento deles puxa uma água preta assustadora!" }
            ].map((test, idx) => (
              <div key={idx} className="bg-blue-700 p-8 rounded-2xl">
                <div className="flex gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-blue-50 mb-6 italic">"{test.text}"</p>
                <div>
                  <p className="font-bold">{test.name}</p>
                  <p className="text-blue-300 text-sm">{test.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-900 mb-12">Dúvidas Frequentes</h2>
          
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-100">
            <FAQItem 
              question="Quanto tempo demora para secar?" 
              answer="Em média de 3 a 4 horas. Graças à nossa máquina de extração de alta potência, o tecido fica apenas levemente úmido, secando rapidamente em ambiente ventilado." 
            />
            <FAQItem 
              question="Os produtos fazem mal para meu pet ou bebê?" 
              answer="De forma alguma! Utilizamos exclusivamente produtos biodegradáveis, atóxicos e hipoalergênicos, garantindo total segurança para toda a sua família." 
            />
            <FAQItem 
              question="Vocês conseguem tirar manchas de urina de animais?" 
              answer="Sim! Nossos produtos possuem ação enzimática que quebra as moléculas da urina, eliminando não apenas a mancha visual, mas também o odor causador do mau cheiro." 
            />
            <FAQItem 
              question="O serviço é feito na minha casa?" 
              answer="Sim, o atendimento é 100% em domicílio. Nossa equipe leva todo o equipamento necessário e realiza o serviço no conforto da sua casa, sem fazer bagunça." 
            />
            <FAQItem 
              question="O cheiro do produto é muito forte?" 
              answer="Não. Utilizamos produtos com fragrâncias suaves e agradáveis de limpeza, que se dissipam rapidamente após a secagem, deixando apenas a sensação de frescor." 
            />
          </div>
          
          <div className="mt-12 text-center bg-blue-100 p-8 rounded-2xl">
            <h3 className="text-xl font-bold text-blue-900 mb-4">Ainda tem dúvidas?</h3>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors">
              <MessageCircle className="w-5 h-5" /> Fale com um Especialista
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 text-white font-bold text-2xl mb-4">
              <Wind className="w-6 h-6" />
              Higielim
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Especialistas em higienização profunda de estofados. Protegendo a saúde e o conforto da sua família com tecnologia e segurança.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><MessageCircle className="w-4 h-4" /> WhatsApp: (11) 98340-4617</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Atendimento em Domicílio</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Horário de Atendimento</h4>
            <ul className="space-y-2 text-sm">
              <li>Segunda a Sexta: 08h às 18h</li>
              <li>Sábados: 08h às 14h</li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-sm text-center">
          &copy; {new Date().getFullYear()} Higielim. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
