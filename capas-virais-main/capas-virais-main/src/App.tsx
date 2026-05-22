import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, ArrowRight, Copy, Infinity, TrendingUp, Clock, ListTodo, Shuffle, MessageCircle, Gamepad2, Maximize, RefreshCcw, FileUp, ChevronDown } from 'lucide-react';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const features = [
  {
    image: "https://i.imgur.com/IZz9DtL.png",
    title: "Processo simples e organizado",
    description: "Da ideia à entrega, tudo acontece de forma clara, sem confusão."
  },
  {
    image: "https://i.imgur.com/sg26HV3.png",
    title: "Criadas para gerar cliques",
    description: "Designs pensados para se destacar em feeds reais do YouTube, não apenas para serem bonitos."
  },
  {
    image: "https://i.imgur.com/vb8XC3R.png",
    title: "Nunca mais perca um upload",
    description: "Receba suas miniaturas com rapidez e dentro do prazo, sempre."
  },
  {
    image: "https://i.imgur.com/DG1tB7l.png",
    title: "Envie pedidos a qualquer momento",
    description: "Solicite novas ideias sempre que precisar, sem limitações."
  },
  {
    image: "https://i.imgur.com/bCNevww.png",
    title: "Testes A/B incluídos",
    description: "Teste diferentes versões e descubra o que realmente performa — sem custo extra."
  },
  {
    image: "https://i.imgur.com/zNoRpt7.png",
    title: "Comunicação rápida e transparente",
    description: "Sem atrasos, sem incertezas. Você sempre sabe o que está acontecendo."
  }
];

const categories = ["Todos", "Finanças", "Podcast", "Informativo", "Vlog", "Diversos"];

const portfolio = [
  {
    image: "https://i.imgur.com/EX08uO8.jpeg",
    title: "O Erro que Está Duplicando Seus Resultados (E Você Não Vê)",
    avatar: "https://picsum.photos/seed/a1/64/64",
    name: "DÓLAR IA",
    abTest: true,
  },
  {
    image: "https://i.imgur.com/1z96h2S.jpeg",
    title: "Aprenda IA em 1 Dia (Veja Essa Transformação)",
    avatar: "https://picsum.photos/seed/a2/64/64",
    name: "INTELIGÊNCIA REAL",
    abTest: false,
  },
  {
    image: "https://i.imgur.com/kpW5yH0.jpeg",
    title: "Isso Machuca… Mas Foi Assim que Fechei um Cliente de R$7K",
    avatar: "https://picsum.photos/seed/a3/64/64",
    name: "LUCAS IA",
    abTest: true,
  },
  {
    image: "https://i.imgur.com/1R6fCxD.jpeg",
    title: "Eu Estava Assim… Até Descobrir Isso no LinkedIn",
    avatar: "https://picsum.photos/seed/a4/64/64",
    name: "GABRIEL MONTEIRO",
    abTest: true,
  },
  {
    image: "https://i.imgur.com/0UAC33J.jpeg",
    title: "MISERICÓRDIA… Isso Pode Ser o Começo do Fim no Brasil",
    avatar: "https://picsum.photos/seed/a5/64/64",
    name: "MISTÉRIOS REVELADOS",
    abTest: true,
  },
  {
    image: "https://i.imgur.com/d8WIy3y.jpeg",
    title: "Se Isso Não Prender Sua Atenção, Nada Mais Vai",
    avatar: "https://picsum.photos/seed/a6/64/64",
    name: "INACREDITÁVEL IA",
    abTest: true,
  },
  {
    image: "https://i.imgur.com/R0F1uHY.jpeg",
    title: "Modo IA Ativado: Como Lucrar no Automático",
    avatar: "https://picsum.photos/seed/a7/64/64",
    name: "MODO ON",
    abTest: true,
    views: "5K visualizações"
  },
  {
    image: "https://i.imgur.com/NEtrOHn.jpeg",
    title: "A Nova IA que Está Viralizando (E Poucos Estão Usando)",
    avatar: "https://picsum.photos/seed/a8/64/64",
    name: "VINICIUS",
    abTest: false,
    views: "10K visualizações"
  },
  {
    image: "https://i.imgur.com/CEGhjeT.jpeg",
    title: "Sua Mente Está Confusa… E Isso Está te Travando",
    avatar: "https://picsum.photos/seed/a9/64/64",
    name: "MENTE RACIONAL",
    abTest: false,
    views: "30M Visualizações"
  }
];

const whyChooseUs = [
  {
    image: "https://i.imgur.com/mnINyRW.png",
    title: "Fluxo simples e direto",
    description: "Envie seu pedido, receba o design e dê seu feedback — sem etapas desnecessárias."
  },
  {
    image: "https://i.imgur.com/oKmZhSr.png",
    title: "Consistência em cada entrega",
    description: "Mantemos um padrão de qualidade elevado em todas as miniaturas, sempre."
  },
  {
    image: "https://i.imgur.com/wF2K4bg.png",
    title: "Criado para performance real",
    description: "Miniaturas feitas para se destacar em feeds reais do YouTube e gerar mais cliques."
  }
];

const Icon1 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon-draw w-8 h-8 xl:w-10 xl:h-10 text-[#171717]">
    <line x1="6" x2="10" y1="11" y2="11"/>
    <line x1="8" x2="8" y1="9" y2="13"/>
    <line x1="15" x2="15.01" y1="12" y2="12"/>
    <line x1="18" x2="18.01" y1="10" y2="10"/>
    <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>
  </svg>
);

const Icon2 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 xl:w-10 xl:h-10 text-[#171717]">
    <g className="c-tl"><path d="M8 3H5a2 2 0 0 0-2 2v3"/></g>
    <g className="c-tr"><path d="M21 8V5a2 2 0 0 0-2-2h-3"/></g>
    <g className="c-bl"><path d="M3 16v3a2 2 0 0 0 2 2h3"/></g>
    <g className="c-br"><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></g>
  </svg>
);

const Icon3 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon-swing w-8 h-8 xl:w-10 xl:h-10 text-[#171717]">
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
    <path d="M3 3v5h5"/>
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/>
    <path d="M16 16h5v5"/>
  </svg>
);

const Icon4 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon-float w-8 h-8 xl:w-10 xl:h-10 text-[#171717]" style={{overflow: 'hidden'}}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/>
    <path d="M14 2v4a2 2 0 0 0 2 2h4"/>
    <path className="arrow-line" d="M12 12v6"/>
    <path className="arrow-head" d="m15 15-3-3-3 3"/>
  </svg>
);

const dobra9Cards = [
  {
    icon: Icon1,
    title: "Envie seu pedido",
    description: "Compartilhe o título do vídeo, ideia ou referência."
  },
  {
    icon: Icon2,
    title: "Nós criamos",
    description: "Desenvolvemos a miniatura com base no seu conteúdo e no estilo do seu canal."
  },
  {
    icon: Icon3,
    title: "Revise e ajuste",
    description: "Analise a thumbnail, envie seu feedback e fazemos os ajustes necessários."
  },
  {
    icon: Icon4,
    title: "Publique e teste",
    description: "Use a versão final e siga para o próximo vídeo sem perder tempo."
  }
];

const testimonials: { name: string; role: string; image: string; text: string; badge?: string }[] = [
  {
    name: "Yash",
    role: "",
    image: "https://picsum.photos/seed/yash/64/64",
    text: "\"Teerth tem sido muito fácil de trabalhar, muito talentoso e realmente sabe o que faz quando se trata de miniaturas para o YouTube. Ele sempre entrega mais do que o esperado, recomendo muito trabalhar com ele!\""
  },
  {
    name: "Nych AI",
    role: "Niches Discovering AI Company",
    image: "https://picsum.photos/seed/nych/64/64",
    text: "\"Design de logo limpo conforme solicitado, ficou feliz em fazer pequenos ajustes e produzir diferentes variações das quais escolhemos a que ficou melhor. Recomendaria o Teerth.\""
  },
  {
    name: "CarryMinati",
    role: "45.3M subscribers",
    image: "https://picsum.photos/seed/carry/64/64",
    text: "\"Gostei muito de trabalhar com o Teerth. Ele entende bem de narrativa visual, e as miniaturas combinaram com nosso conteúdo e melhoraram o visual geral do canal.\""
  },
  {
    name: "Alex",
    role: "Content Creator",
    image: "https://picsum.photos/seed/alex/64/64",
    text: "\"Trabalho incrível! As miniaturas aumentaram significativamente meu CTR. Recomendo muito o Teerth para quem quer melhorar seu canal no YouTube.\""
  },
  {
    name: "Sarah",
    role: "Marketing Director",
    image: "https://picsum.photos/seed/sarah/64/64",
    text: "\"Teerth é um verdadeiro profissional. Entregou designs de alta qualidade no prazo e foi muito receptivo ao feedback. Com certeza trabalharei com ele novamente.\""
  },
  {
    name: "David",
    role: "Tech Reviewer",
    image: "https://picsum.photos/seed/david/64/64",
    text: "\"A atenção aos detalhes é incomparável. Meu canal parece muito mais profissional agora. Obrigado pelo trabalho incrível!\""
  },
  {
    name: "Emily",
    role: "Vlogger",
    image: "https://picsum.photos/seed/emily/64/64",
    text: "\"Eu estava lutando para conseguir visualizações, mas depois que o Teerth redesenhou minhas miniaturas, meu canal explodiu! Melhor investimento de todos.\""
  },
  {
    name: "Michael",
    role: "Gaming Channel",
    image: "https://picsum.photos/seed/michael/64/64",
    text: "\"Entrega super rápida e exatamente o que pedi. Os designs são chamativos e capturam perfeitamente a vibe dos meus vídeos.\""
  },
  {
    name: "Jessica",
    role: "Fitness Coach",
    image: "https://picsum.photos/seed/jessica/64/64",
    text: "\"Teerth transformou completamente a identidade visual da minha marca. As miniaturas são limpas, envolventes e altamente clicáveis. Trabalho incrível!\""
  },
  {
    name: "Ryan",
    role: "Entrepreneur",
    image: "https://picsum.photos/seed/ryan/64/64",
    text: "\"Trabalhar com o Teerth foi um divisor de águas para o meu negócio. Os visuais são impressionantes e perfeitamente alinhados com a mensagem da minha marca.\""
  }
];

const faqs = [
  {
    question: "Qual é o prazo de entrega?",
    answer: "Normalmente entregamos a primeira versão em 24 a 48 horas, dependendo da complexidade do pedido."
  },
  {
    question: "E se eu não gostar do design?",
    answer: "Oferecemos revisões ilimitadas até que você esteja 100% satisfeito com o resultado final."
  },
  {
    question: "Vocês seguem o estilo do nosso canal?",
    answer: "Sim, analisamos a identidade visual do seu canal e garantimos que cada miniatura combine com o seu estilo único."
  },
  {
    question: "Vocês focam em performance ou apenas no visual?",
    answer: "Ambos. Criamos miniaturas visualmente impressionantes e otimizadas para altas taxas de clique (CTR)."
  },
  {
    question: "Vocês já trabalharam com grandes criadores ou marcas?",
    answer: "Sim, já fizemos parcerias com diversos criadores e marcas de alto nível para elevar sua presença visual."
  },
  {
    question: "Vocês aceitam trabalhos de longo prazo ou em grande volume?",
    answer: "Com certeza. Oferecemos soluções escaláveis para criadores e agências que precisam de designs consistentes e em grande quantidade."
  },
  {
    question: "Vocês trabalham com agências ou equipes?",
    answer: "Sim, nos integramos perfeitamente com agências e equipes criativas para fornecer suporte de design confiável."
  },
  {
    question: "Vocês oferecem serviços de design gráfico personalizados?",
    answer: "Além de miniaturas, também criamos banners para canais, logotipos e outros gráficos promocionais sob demanda."
  }
];

const dobra11LeftCards = [
  "https://i.imgur.com/VrXgcqU.jpeg",
  "https://i.imgur.com/qnYUOfz.jpeg",
  "https://i.imgur.com/gntISPy.jpeg",
  "https://i.imgur.com/d7m8EbM.jpeg",
];

const dobra11RightCards = [
  "https://i.imgur.com/KmYfZ6M.jpeg",
  "https://i.imgur.com/4n8cA2t.jpeg",
  "https://i.imgur.com/Dw4bF0S.jpeg",
  "https://i.imgur.com/9x6G9ot.jpeg",
];

const cards1 = [
  "https://i.imgur.com/GnwppDy.jpeg",
  "https://i.imgur.com/v7dThfG.jpeg",
  "https://i.imgur.com/NeEGhPr.jpeg",
  "https://i.imgur.com/UmloeFX.jpeg",
  "https://i.imgur.com/FsVWW9F.jpeg",
  "https://i.imgur.com/FX5tWFR.jpeg",
  "https://i.imgur.com/V4i7nxr.jpeg",
  "https://i.imgur.com/y8cOW17.jpeg",
  "https://i.imgur.com/ByXnC47.jpeg",
  "https://i.imgur.com/HxiWp0E.jpeg",
];

const cards2 = [
  "https://i.imgur.com/ghbxCPk.jpeg",
  "https://i.imgur.com/99Y25LK.jpeg",
  "https://i.imgur.com/2tusgjZ.jpeg",
  "https://i.imgur.com/0cPru0u.jpeg",
  "https://i.imgur.com/CXnOZiY.jpeg",
  "https://i.imgur.com/5ef3BOi.jpeg",
  "https://i.imgur.com/xpko885.jpeg",
  "https://i.imgur.com/nAmijkS.jpeg",
  "https://i.imgur.com/ZhfAa5U.jpeg",
  "https://i.imgur.com/ZpUivgO.jpeg",
];

export const HoverText = ({ children, hovered }: { children: string, hovered?: boolean }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chars1Ref = useRef<(HTMLSpanElement | null)[]>([]);
  const chars2Ref = useRef<(HTMLSpanElement | null)[]>([]);

  const { contextSafe } = useGSAP({ scope: containerRef });

  const handleMouseOver = contextSafe(() => {
    gsap.to(chars1Ref.current, {
      yPercent: -100,
      stagger: 0.04,
      duration: 0.4,
      ease: "power2.inOut"
    });

    gsap.to(chars2Ref.current, {
      yPercent: -100,
      stagger: 0.04,
      duration: 0.4,
      ease: "power2.inOut"
    });
  });

  const handleMouseLeave = contextSafe(() => {
    gsap.to(chars1Ref.current, {
      yPercent: 0,
      stagger: 0.04,
      duration: 0.4,
      ease: "power2.inOut"
    });

    gsap.to(chars2Ref.current, {
      yPercent: 0,
      stagger: 0.04,
      duration: 0.4,
      ease: "power2.inOut"
    });
  });

  useEffect(() => {
    if (hovered === undefined) return;
    if (hovered) {
      handleMouseOver();
    } else {
      handleMouseLeave();
    }
  }, [hovered]);

  const chars = children.split('');

  return (
    <div
      ref={containerRef}
      onMouseEnter={hovered === undefined ? handleMouseOver : undefined}
      onMouseLeave={hovered === undefined ? handleMouseLeave : undefined}
      className="relative overflow-hidden h-[20px] leading-[20px] cursor-pointer flex"
    >
      <div className="flex">
        {chars.map((char, i) => (
          <span 
            key={`top-${i}`} 
            ref={el => { chars1Ref.current[i] = el; }}
            className="inline-block whitespace-pre"
          >
            {char}
          </span>
        ))}
      </div>
      <div className="absolute top-full left-0 flex">
        {chars.map((char, i) => (
          <span 
            key={`bottom-${i}`} 
            ref={el => { chars2Ref.current[i] = el; }}
            className="inline-block whitespace-pre"
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
};

const CategoryButton = ({ cat, className, onClick }: { cat: string, className: string, onClick: () => void, key?: React.Key }) => {
  const [isHovered, setIsHovered] = useState(false);
  const isDisabled = cat !== 'Todos';
  return (
    <button 
      onClick={isDisabled ? undefined : onClick}
      onMouseEnter={() => !isDisabled && setIsHovered(true)}
      onMouseLeave={() => !isDisabled && setIsHovered(false)}
      className={`${className} flex items-center justify-center ${isDisabled ? 'cursor-default' : ''}`}
    >
      <HoverText hovered={isHovered}>{cat}</HoverText>
    </button>
  );
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [isFaleConoscoHovered, setIsFaleConoscoHovered] = useState(false);
  const [isVejaTrabalhosHovered, setIsVejaTrabalhosHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [vagas] = useState(5);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ isDragging: false, lastX: 0 });

  useEffect(() => {
    /* ─── JavaScript ─── */
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const delay = i * 80; // cascata em ms
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 } // 15% visível = dispara
    );

    document.querySelectorAll('.reveal')
      .forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      
      // Ignore very small scroll movements to prevent jittering
      if (Math.abs(delta) < 12) return;
      
      if (delta > 0 && currentScrollY > 50) {
        setIsNavbarVisible(false); // Scrolling down
      } else {
        setIsNavbarVisible(true);  // Scrolling up
      }
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationId: number;
    let lastTime = performance.now();
    let accumulator = 0;
    const speed = 40; // pixels per second

    const scroll = (time: number) => {
      const dt = time - lastTime;
      lastTime = time;

      accumulator += (speed * dt) / 1000;
      if (accumulator >= 1) {
        const step = Math.floor(accumulator);
        el.scrollLeft += step;
        accumulator -= step;
      }
      
      // Loop when reaching the end of the first set
      const halfWidth = el.scrollWidth / 2;
      if (el.scrollLeft >= halfWidth) {
        el.scrollLeft -= halfWidth;
      } else if (el.scrollLeft <= 0) {
        el.scrollLeft += halfWidth;
      }
      
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    dragRef.current.isDragging = true;
    dragRef.current.lastX = e.pageX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragRef.current.isDragging) return;
    e.preventDefault();
    const el = scrollRef.current;
    if (!el) return;
    
    const deltaX = e.pageX - dragRef.current.lastX;
    dragRef.current.lastX = e.pageX;
    
    el.scrollLeft -= deltaX;
  };

  const handleMouseUpOrLeave = () => {
    dragRef.current.isDragging = false;
  };

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const end = new Date();
      end.setDate(end.getDate() + ((7 - end.getDay()) % 7 || 7));
      end.setHours(23, 59, 59, 0);
      const diff = end.getTime() - now.getTime();
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000)
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navbarHeight = 85; // 65px height + 20px top
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="font-sans flex flex-col items-center overflow-x-clip relative w-full">
      
      {/* Dobra 1 */}
      <div className="w-full min-h-screen flex flex-col items-center overflow-hidden relative">
        {/* Navbar Placeholder to prevent layout shift */}
        <div className="w-[calc(100%-40px)] max-w-[857px] h-[65px] mt-[20px] shrink-0 opacity-0 pointer-events-none" />
        
        {/* Navbar */}
      <nav className={`fixed top-[20px] left-1/2 w-[calc(100%-40px)] max-w-[857px] h-[65px] px-4 md:px-6 flex items-center justify-between z-50 bg-white/40 backdrop-blur-md border-[1px] border-[#DADADA] rounded-full transition-transform duration-[1500ms] ease-in-out ${isNavbarVisible ? '-translate-x-1/2 translate-y-0' : '-translate-x-1/2 -translate-y-[150%]'}`}>
        <div className="flex items-center gap-2 h-[40px]">
          <img src="https://i.imgur.com/Q1uIXKg.png" alt="Capas Virais" className="h-[40px]" referrerPolicy="no-referrer" />
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#171717]">
          <a href="#miniaturas" onClick={(e) => handleScroll(e, 'miniaturas')}><HoverText>Miniaturas</HoverText></a>
          <a href="#videos" onClick={(e) => handleScroll(e, 'videos')}><HoverText>Vídeos</HoverText></a>
          <a href="#marcas" onClick={(e) => handleScroll(e, 'marcas')}><HoverText>Marcas</HoverText></a>
          <a href="#avaliacoes" onClick={(e) => handleScroll(e, 'avaliacoes')}><HoverText>Avaliações</HoverText></a>
          <a href="#faq" onClick={(e) => handleScroll(e, 'faq')}><HoverText>FAQ</HoverText></a>
        </div>
        
        {/* Desktop Button */}
        <button 
          className="hidden md:block bg-[#171717] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-black transition-colors"
          onMouseEnter={() => setIsFaleConoscoHovered(true)}
          onMouseLeave={() => setIsFaleConoscoHovered(false)}
          onClick={() => window.open('https://wa.me/5521971428453?text=Olá,%20quero%20mais%20informações', '_blank')}
        >
          <HoverText hovered={isFaleConoscoHovered}>Fale conosco</HoverText>
        </button>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden w-[36px] h-[36px] bg-[#171717] rounded-[10px] flex flex-col items-center justify-center gap-[4px] relative overflow-hidden shrink-0"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className={`w-[18px] h-[2px] bg-white transition-all duration-300 ease-in-out origin-center ${isMobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`w-[18px] h-[2px] bg-white transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'}`} />
          <span className={`w-[18px] h-[2px] bg-white transition-all duration-300 ease-in-out origin-center ${isMobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed top-[95px] left-1/2 -translate-x-1/2 w-[calc(100%-40px)] z-40 bg-white/40 backdrop-blur-md border-[1px] border-[#DADADA] rounded-[24px] overflow-hidden transition-all duration-500 ease-in-out md:hidden ${isMobileMenuOpen ? 'opacity-100 max-h-[400px] py-6 shadow-lg' : 'opacity-0 max-h-0 py-0 pointer-events-none'}`}
      >
        <div className="flex flex-col items-center gap-6 text-[16px] font-bold text-[#171717]">
          {[
            { id: 'miniaturas', label: 'Miniaturas' },
            { id: 'videos', label: 'Vídeos' },
            { id: 'marcas', label: 'Marcas' },
            { id: 'avaliacoes', label: 'Avaliações' },
            { id: 'faq', label: 'FAQ' },
          ].map((item, index) => (
            <a 
              key={item.id}
              href={`#${item.id}`} 
              onClick={(e) => { handleScroll(e, item.id); setIsMobileMenuOpen(false); }}
              className={`transform transition-all duration-500 hover:text-black ${isMobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}
              style={{ transitionDelay: isMobileMenuOpen ? `${index * 80 + 100}ms` : '0ms' }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.open('https://wa.me/5521971428453?text=Olá,%20quero%20mais%20informações', '_blank'); setIsMobileMenuOpen(false); }}
            className={`transform transition-all duration-500 bg-[#171717] text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-black mt-2 ${isMobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}
            style={{ transitionDelay: isMobileMenuOpen ? `${5 * 80 + 100}ms` : '0ms' }}
          >
            Fale conosco
          </a>
        </div>
      </div>

      {/* Main Content */}
      <main className="w-full max-w-[1280px] flex-1 flex flex-col xl:flex-row items-start xl:items-center justify-center xl:justify-between px-[20px] xl:px-10 relative z-10">
        
        {/* Left Content */}
        <div className="w-full xl:w-[500px] flex flex-col items-center xl:items-start text-center xl:text-left z-10 relative shrink-0 mt-[40px] xl:mt-[20px]">
          <h1 className="reveal title-font font-semibold text-[30px] xl:text-[46px] leading-[1.1] tracking-tight mb-[16px] xl:mb-[32px]" style={{ background: 'linear-gradient(180deg, #000000 0%, #4A4A4A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Nós criamos miniaturas<br />
            que fazem seus vídeos<br />
            serem clicados.
          </h1>
          <p className="reveal text-[15px] xl:text-[18px] font-medium leading-relaxed text-brand-subtitle mb-[16px] xl:mb-[32px] max-w-[480px]" style={{ transitionDelay: '100ms' }}>
            Fazemos parceria com empreendedores, empresas e criadores de conteúdo para criar miniaturas e visuais de alto nível que tornam sua marca inesquecível.
          </p>
          
          <div className="flex flex-col items-start gap-4 w-full sm:w-auto px-[10px] sm:px-0">
            <div className="reveal w-full sm:w-auto" style={{ transitionDelay: '200ms' }}>
              <button 
                className="group relative flex items-center justify-center gap-3 md:gap-4 md:hover:gap-8 rounded-full px-6 py-4 md:px-8 md:hover:px-12 md:py-5 text-[14px] md:text-[16px] font-extrabold text-white tracking-wide transition-all duration-500 ease-out md:hover:scale-105 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] w-full sm:w-auto"
                onClick={() => window.open('https://wa.me/5521971428453', '_blank')}
              >
                {/* Borda em Degradê (3px) */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#2C2C2C] to-[#585858] transition-all duration-500 ease-out"></div>
              
              {/* Fundo Interno Escuro em Degradê */}
              <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#161616] to-[#414141] transition-all duration-500 ease-out"></div>
              
              {/* Texto do Botão */}
              <span className="relative z-10 mt-[2px]">Trabalhe conosco</span>
              
              {/* Seta Longa com Degradê */}
              <svg 
                className="relative z-10 w-[80px] md:w-[140px] md:group-hover:w-[170px] transition-all duration-500 ease-out md:group-hover:translate-x-2" 
                viewBox="0 0 112 10" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="arrow-gradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#414141" stopOpacity="0" />
                    <stop offset="50%" stopColor="#414141" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#F6F6F6" stopOpacity="1" />
                  </linearGradient>
                </defs>
                {/* Linha da Seta e Ponta (Caminho Único) */}
                <path 
                  d="M0 5H110 M104 1L110 5L104 9" 
                  stroke="url(#arrow-gradient)" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
              </button>
            </div>
            <div className="reveal w-[260px] h-[52px]" style={{ transitionDelay: '300ms' }}>
              <button 
                className="bg-white text-[#171717] px-8 py-4 rounded-full text-[14px] font-normal flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors border border-[#DADADA] shadow-sm w-[260px] h-[52px]"
                onMouseEnter={() => setIsVejaTrabalhosHovered(true)}
                onMouseLeave={() => setIsVejaTrabalhosHovered(false)}
              >
                <Copy className="w-[18px] h-[18px] text-[#171717]/50" />
                <HoverText hovered={isVejaTrabalhosHovered}>Veja nossos trabalhos</HoverText>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Cards (Horizontal Scroll) */}
        <div className="xl:hidden w-full relative h-[450px] pointer-events-none shrink-0 mt-[40px] mb-[40px]">
          <div className="absolute top-1/2 left-[-100px] -translate-y-1/2 flex flex-col gap-[6px] -rotate-5 origin-left">
            {/* Row 1 - Scrolling Left */}
            <div className="flex flex-row animate-scroll-left w-max">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex flex-row gap-[15px] pr-[15px]">
                  {cards1.map((src, index) => (
                    <Card key={index} image={src} />
                  ))}
                </div>
              ))}
            </div>

            {/* Row 2 - Scrolling Right */}
            <div className="flex flex-row animate-scroll-right w-max">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex flex-row gap-[15px] pr-[15px]">
                  {cards2.map((src, index) => (
                    <Card key={index} image={src} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>

      {/* Desktop Cards (Absolute positioned to bleed to the right) */}
      <div className="hidden xl:flex absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1280px] h-full pointer-events-none z-0">
        {/* Container starts at 550px but has 150px padding, making the cards visually start at 700px. 
            This gives 150px of safe space on the left so the rotated cards don't get cut off by the mask boundary. */}
        <div className="absolute left-[550px] top-0 w-[2000px] h-full mask-image-vertical flex justify-start pl-[150px]">
          <div className="flex gap-[6px] rotate-6 origin-top mt-[-200px]">
            <CardColumns />
          </div>
        </div>
      </div>
      </div>

      {/* Dobra 2 */}
      <section id="videos" className="dobra-2 w-full max-w-[1280px] flex flex-col items-center px-[20px] xl:px-10 py-[60px] xl:py-[100px] z-10 relative">
        <div className="flex flex-col items-center text-center max-w-[800px] mb-[60px] xl:mb-[80px]">
          <h2 className="reveal title-font text-[30px] xl:text-[40px] font-bold text-[#171717] leading-[1.2] mb-[32px]">
            O sistema por trás de<br />miniaturas que geram cliques
          </h2>
          <p className="reveal text-[15px] xl:text-[18px] text-[#5B5B5B] font-medium leading-relaxed max-w-[600px] xl:w-[800px] xl:max-w-[800px]">
            Pare de perder tempo com freelancers lentos e resultados inconsistentes.<br className="hidden xl:block" /> Oferecemos um sistema rápido, confiável e estratégico, criado para <br className="hidden xl:block" /> aumentar sua taxa de cliques (CTR).
          </p>
        </div>

        {/* Cards Grid */}
        <div className="flex flex-col md:grid md:grid-cols-2 xl:grid-cols-3 gap-0 w-full mb-[40px] xl:mb-[60px] md:border-[3px] md:border-dashed md:border-[#DADADA]">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`reveal card flex flex-col items-center justify-center text-center w-full ${['h-[180.4px]', 'h-[198.4px]', 'h-[190.4px]', 'h-[208.4px]', 'h-[208.4px]', 'h-[217px]'][index]} md:h-auto xl:w-auto xl:h-auto xl:min-h-[200px] py-[20px] px-[20px] xl:px-[3px] xl:pt-[15px] xl:pb-[15px] border-[#DADADA] border-dashed border-x-[3px] border-t-0 ${index === features.length - 1 ? 'border-b-0' : 'border-b-[3px]'} md:border-l-0 md:border-t-0 ${index % 2 === 0 ? 'md:border-r-[3px]' : 'md:border-r-0'} ${index < 4 ? 'md:border-b-[3px]' : 'md:border-b-0'} ${index % 3 !== 2 ? 'xl:border-r-[3px]' : 'xl:border-r-0'} ${index < 3 ? 'xl:border-b-[3px]' : 'xl:border-b-0'}`}
            >
              <div className="flex flex-col items-center gap-[10px]">
                <img src={feature.image} alt={feature.title} className="w-[90px] h-[70px] object-contain" referrerPolicy="no-referrer" />
                <h3 className="text-[18px] font-bold text-[#171717]">{feature.title}</h3>
                <p className="text-[16px] text-[#5B5B5B] leading-snug">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal w-full sm:w-auto">
          <button 
            className="group relative flex items-center justify-center gap-3 md:gap-4 md:hover:gap-8 rounded-full px-6 py-4 md:px-8 md:hover:px-12 md:py-5 text-[14px] md:text-[16px] font-extrabold text-white tracking-wide transition-all duration-500 ease-out md:hover:scale-105 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] w-full sm:w-auto"
            onClick={() => window.open('https://wa.me/5521971428453', '_blank')}
          >
            {/* Borda em Degradê (3px) */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#2C2C2C] to-[#585858] transition-all duration-500 ease-out"></div>
          
          {/* Fundo Interno Escuro em Degradê */}
          <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#161616] to-[#414141] transition-all duration-500 ease-out"></div>
          
          {/* Texto do Botão */}
          <span className="relative z-10 mt-[2px]">Veja nossos trabalhos</span>
          
          {/* Seta Longa com Degradê */}
          <svg 
            className="relative z-10 w-[80px] md:w-[140px] md:group-hover:w-[170px] transition-all duration-500 ease-out md:group-hover:translate-x-2" 
            viewBox="0 0 112 10" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="arrow-gradient-d2" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#414141" stopOpacity="0" />
                <stop offset="50%" stopColor="#414141" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#F6F6F6" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path 
              d="M0 5H110 M104 1L110 5L104 9" 
              stroke="url(#arrow-gradient-d2)" 
              strokeWidth="1.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
          </button>
        </div>
      </section>


      {/* Timer de Urgência */}
      <section className="w-full flex flex-col items-center bg-[#0A0A0A] px-[20px] xl:px-10 py-[50px] xl:py-[80px] z-10 relative overflow-hidden">
        <div className="w-full max-w-[860px] flex flex-col items-center text-center z-10">

          <div className="flex items-center gap-[10px] mb-[20px]">
            <span className="w-[8px] h-[8px] rounded-full bg-red-500 animate-pulse inline-block shrink-0" />
            <span className="text-red-400 text-[11px] xl:text-[13px] font-semibold tracking-[0.2em] uppercase" style={{fontFamily: '"Space Grotesk", sans-serif'}}>Vagas Limitadas Esta Semana</span>
          </div>

          <h2 className="title-font text-[28px] xl:text-[44px] font-bold text-white leading-[1.15] mb-[16px]">
            Restam apenas <span className="text-red-400">{vagas} vagas</span> disponíveis
          </h2>

          <p className="text-[15px] xl:text-[18px] text-white/50 font-medium leading-relaxed mb-[40px] max-w-[520px]">
            Após preencher, a fila fecha até a próxima semana. Garanta sua vaga antes que o tempo acabe.
          </p>

          <div className="flex gap-[10px] xl:gap-[16px] mb-[44px]">
            {[
              { label: 'Dias', value: String(timeLeft.days).padStart(2, '0') },
              { label: 'Horas', value: String(timeLeft.hours).padStart(2, '0') },
              { label: 'Min', value: String(timeLeft.minutes).padStart(2, '0') },
              { label: 'Seg', value: String(timeLeft.seconds).padStart(2, '0') },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-[10px]">
                <div className="w-[72px] xl:w-[104px] h-[72px] xl:h-[104px] bg-white/5 border border-white/10 rounded-[16px] xl:rounded-[20px] flex items-center justify-center">
                  <span className="title-font text-[28px] xl:text-[46px] font-bold text-white leading-none tabular-nums">
                    {item.value}
                  </span>
                </div>
                <span className="text-[10px] xl:text-[12px] text-white/30 uppercase tracking-[0.15em]" style={{fontFamily: '"Space Grotesk", sans-serif'}}>{item.label}</span>
              </div>
            ))}
          </div>

          <button
            className="group relative flex items-center justify-center gap-3 md:gap-4 md:hover:gap-8 rounded-full px-8 py-4 md:px-10 md:hover:px-14 md:py-5 text-[15px] md:text-[17px] font-extrabold text-white tracking-wide transition-all duration-500 ease-out md:hover:scale-105 w-full sm:w-auto"
            style={{boxShadow: '0 20px_50px_-10px rgba(239,68,68,0.4)', fontFamily: '"Space Grotesk", sans-serif'}}
            onClick={() => window.open('https://wa.me/5521971428453', '_blank')}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-red-500 to-red-700 transition-all duration-500" />
            <div className="absolute inset-[2px] rounded-full bg-gradient-to-b from-red-600 to-red-800 transition-all duration-500" />
            <span className="relative z-10 mt-[2px]">Garantir minha vaga agora</span>
            <svg className="relative z-10 w-[80px] md:w-[130px] md:group-hover:w-[160px] transition-all duration-500 ease-out" viewBox="0 0 112 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="arrow-timer" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#dc2626" stopOpacity="0" />
                  <stop offset="60%" stopColor="#ef4444" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#fca5a5" stopOpacity="1" />
                </linearGradient>
              </defs>
              <path d="M0 5H110 M104 1L110 5L104 9" stroke="url(#arrow-timer)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

        </div>
      </section>
      {/* Dobra 3 */}
      <section id="miniaturas" className="w-full flex flex-col items-center bg-[#F6F6F6] px-[20px] xl:px-10 py-[60px] xl:py-[100px] z-10 relative">
        <div className="w-full max-w-[1280px] flex flex-col items-center">
          <div className="flex flex-col items-center text-center max-w-[800px]">
            <h2 className="reveal title-font text-[30px] xl:text-[40px] font-bold text-[#171717] leading-[1.2] mb-[15px] xl:mb-[20px]">
              Designs de miniaturas que criamos<br className="hidden xl:block" /> para canais reais
            </h2>
            <p className="reveal text-[15px] xl:text-[18px] text-[#5B5B5B] font-medium leading-relaxed mb-[32px] xl:mb-[40px] xl:h-[55.25px]">
              Uma seleção de miniaturas que criamos em diferentes nichos.
            </p>
          </div>

          {/* Desktop Categories */}
          <div className="reveal hidden xl:flex gap-3 justify-center mb-[40px]">
            {categories.map((cat, i) => (
              <CategoryButton 
                key={i} 
                cat={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-[16px] font-medium transition-colors ${activeCategory === cat ? 'bg-[#171717] text-white' : 'bg-[#EAEAEA] text-[#171717] hover:bg-[#D4D4D4]'}`}
              />
            ))}
          </div>

          {/* Mobile Categories */}
          <div className="reveal flex xl:hidden flex-col items-center justify-center w-[350px] h-[160px] px-[30px] gap-[12px] mb-[32px]">
            <div className="flex justify-center gap-[8px] w-full">
              {categories.slice(0, 3).map((cat, i) => (
                <CategoryButton 
                  key={i} 
                  cat={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-[14px] font-medium ${activeCategory === cat ? 'bg-[#171717] text-white' : 'bg-[#EAEAEA] text-[#171717]'}`}
                />
              ))}
            </div>
            <div className="flex justify-center gap-[8px] w-full">
              {categories.slice(3, 5).map((cat, i) => (
                <CategoryButton 
                  key={i+3} 
                  cat={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-[14px] font-medium ${activeCategory === cat ? 'bg-[#171717] text-white' : 'bg-[#EAEAEA] text-[#171717]'}`}
                />
              ))}
            </div>
            <div className="flex justify-center gap-[8px] w-full">
              {categories.slice(5, 6).map((cat, i) => (
                <CategoryButton 
                  key={i+5} 
                  cat={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-[14px] font-medium ${activeCategory === cat ? 'bg-[#171717] text-white' : 'bg-[#EAEAEA] text-[#171717]'}`}
                />
              ))}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="flex flex-col xl:grid xl:grid-cols-3 gap-[20px] xl:gap-[15px] w-full items-center xl:items-start">
            {portfolio.map((item, index) => {
              const dynamicImage = activeCategory === "Todos" ? item.image : `https://picsum.photos/seed/${activeCategory.replace(/\s+/g, '')}-${index}/820/460`;
              return (
              <div key={index} className="reveal flex flex-col w-full h-auto xl:w-[410px] text-left">
                {/* Image Container */}
                <div className="relative w-full aspect-video xl:aspect-auto xl:h-[230px] rounded-[12px] overflow-hidden mb-[16px] shrink-0">
                  <img src={dynamicImage} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                {/* Content */}
                <h3 className="text-[16px] xl:text-[18px] font-bold text-[#171717] leading-snug mb-[12px] line-clamp-2">
                  {item.title}
                </h3>
                <div className="flex items-center mt-auto">
                  <img src={item.avatar} alt={item.name} className="w-6 h-6 xl:w-8 xl:h-8 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <span className="text-[14px] xl:text-[15px] font-medium text-[#171717] ml-[8px]">{item.name}</span>
                  {item.views && (
                    <div className="ml-auto flex items-center gap-1 bg-[#171717] text-white px-3 py-1 rounded-full text-[12px] xl:text-[13px] font-medium">
                      <TrendingUp className="w-3 h-3 xl:w-4 xl:h-4" />
                      {item.views}
                    </div>
                  )}
                </div>
              </div>
            )})}
          </div>
        </div>
      </section>

      {/* Dobra 4 - Why Creators Choose Us */}
      <section id="marcas" className="w-full flex flex-col items-center bg-[#F6F6F6] px-[20px] xl:px-10 py-[60px] xl:py-[100px] z-10 relative">
        <div className="w-full max-w-[1280px] flex flex-col items-center">
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-[800px] mb-[32px]">
            <h2 className="reveal title-font text-[31px] xl:text-[40px] font-bold text-[#171717] leading-[1.2] mb-[15px] xl:mb-[20px]">
              Por que criadores escolhem a gente?
            </h2>
            <p className="reveal text-[15px] xl:text-[18px] text-[#5B5B5B] font-medium leading-relaxed xl:h-[85px]">
              Substituímos freelancers dispersos e processos lentos por um sistema simples, confiável e pensado para entregar velocidade, consistência e performance.
            </p>
          </div>

          {/* Cards Container */}
          <div className="flex flex-col xl:flex-row gap-[20px] w-full items-center xl:items-start justify-center mb-[40px] xl:mb-[60px]">
            {whyChooseUs.map((item, index) => (
              <div 
                key={index} 
                className="reveal flex flex-col w-full max-w-[350px] xl:max-w-none h-[350px] xl:w-[410px] xl:h-[362px] bg-white rounded-[20px] overflow-hidden shadow-sm border border-[#EAEAEA]"
              >
                {/* Inner Card (Visual Area) */}
                <div className="w-full h-[240px] xl:h-[250px] p-[5px] pb-0">
                  <div className="w-full h-full rounded-[16px] overflow-hidden bg-[#F0F0F0]">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer" 
                    />
                  </div>
                </div>

                {/* Text Content */}
                <div className="flex flex-col p-[10px] xl:p-[12px] mt-auto">
                  <h3 className="text-[20px] font-bold text-[#171717] leading-snug mb-[8px]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] text-[#5B5B5B] leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal w-full sm:w-auto">
            <button 
              className="group relative flex items-center justify-center gap-3 md:gap-4 md:hover:gap-8 rounded-full px-6 py-4 md:px-8 md:hover:px-12 md:py-5 text-[14px] md:text-[16px] font-extrabold text-white tracking-wide transition-all duration-500 ease-out md:hover:scale-105 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] w-full sm:w-auto"
              onClick={() => window.open('https://wa.me/5521971428453', '_blank')}
            >
              {/* Borda em Degradê (3px) */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#2C2C2C] to-[#585858] transition-all duration-500 ease-out"></div>
            
            {/* Fundo Interno Escuro em Degradê */}
            <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#161616] to-[#414141] transition-all duration-500 ease-out"></div>
            
            {/* Texto do Botão */}
            <span className="relative z-10 mt-[2px]">Ver como funciona</span>
            
            {/* Seta Longa com Degradê */}
            <svg 
              className="relative z-10 w-[80px] md:w-[140px] md:group-hover:w-[170px] transition-all duration-500 ease-out md:group-hover:translate-x-2" 
              viewBox="0 0 112 10" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="arrow-gradient-d4" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#414141" stopOpacity="0" />
                  <stop offset="50%" stopColor="#414141" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#F6F6F6" stopOpacity="1" />
                </linearGradient>
              </defs>
              <path 
                d="M0 5H110 M104 1L110 5L104 9" 
                stroke="url(#arrow-gradient-d4)" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Dobra de Depoimentos */}
      <section id="avaliacoes" className="w-full flex flex-col items-center bg-[#F6F6F6] py-[60px] xl:py-[100px] z-10 relative overflow-hidden">
        <div className="w-full flex flex-col items-center">
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-[800px] mb-[40px] px-[20px] xl:px-10">
            <h2 className="reveal title-font text-[31px] xl:text-[40px] font-bold text-[#171717] leading-[1.2] mb-[15px] xl:mb-[20px]">
              O que os criadores dizem
            </h2>
            <p className="reveal text-[15px] xl:text-[18px] text-[#5B5B5B] font-medium leading-relaxed xl:h-[80.5px]">
              Não acredite apenas na nossa palavra. Veja o que nossos clientes têm a dizer sobre trabalhar conosco.
            </p>
          </div>

          {/* Carousel Container */}
          <div 
            ref={scrollRef}
            className="reveal w-full relative flex overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
          >
            {/* The scrolling track */}
            <div className="flex w-max">
              {/* First set of cards */}
              <div className="flex gap-[10px] xl:gap-[20px] pr-[10px] xl:pr-[20px]">
                {testimonials.map((testimonial, index) => (
                  <div 
                    key={`t1-${index}`}
                    className="flex flex-col w-[350px] xl:w-[400px] min-h-[284px] xl:min-h-[285px] h-max bg-white rounded-[15px] border border-[#EAEAEA] p-[20px] shrink-0 relative"
                  >
                    {/* Badge if exists */}
                    {testimonial.badge && (
                      <div className="absolute top-[-15px] right-[20px] bg-[#171717] text-white text-[12px] font-bold px-[12px] py-[6px] rounded-full flex items-center gap-[6px] shadow-md rotate-3 z-10">
                        <Star className="w-3 h-3 fill-current" />
                        {testimonial.badge}
                      </div>
                    )}
                    
                    {/* Header */}
                    <div className="flex items-center">
                      <img src={testimonial.image} alt={testimonial.name} className="w-[64px] h-[64px] md:w-[55px] md:h-[55px] rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                      
                      {/* Divider */}
                      <div className="w-[2px] h-[69px] md:h-[60px] bg-[#EAEAEA] mx-[12px] shrink-0 rounded-full"></div>
                      
                      {/* Name & Role */}
                      <div className="flex flex-col justify-center">
                        <span className="text-[16px] font-bold text-[#171717] leading-tight">{testimonial.name}</span>
                        {testimonial.role && (
                          <span className="text-[16px] font-medium text-[#888888] leading-tight mt-[2px]">{testimonial.role}</span>
                        )}
                      </div>
                    </div>
                    
                    {/* Text */}
                    <p className="text-[18px] md:text-[16px] text-[#171717] font-medium leading-relaxed md:leading-[28px] mt-[38px] md:mt-[32px]">
                      {testimonial.text}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Second set of cards (for infinite scroll) */}
              <div className="flex gap-[10px] xl:gap-[20px] pr-[10px] xl:pr-[20px]">
                {testimonials.map((testimonial, index) => (
                  <div 
                    key={`t2-${index}`}
                    className="flex flex-col w-[350px] xl:w-[400px] min-h-[284px] xl:min-h-[285px] h-max bg-white rounded-[15px] border border-[#EAEAEA] p-[20px] shrink-0 relative"
                  >
                    {/* Badge if exists */}
                    {testimonial.badge && (
                      <div className="absolute top-[-15px] right-[20px] bg-[#171717] text-white text-[12px] font-bold px-[12px] py-[6px] rounded-full flex items-center gap-[6px] shadow-md rotate-3 z-10">
                        <Star className="w-3 h-3 fill-current" />
                        {testimonial.badge}
                      </div>
                    )}
                    
                    {/* Header */}
                    <div className="flex items-center">
                      <img src={testimonial.image} alt={testimonial.name} className="w-[64px] h-[64px] md:w-[55px] md:h-[55px] rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                      
                      {/* Divider */}
                      <div className="w-[2px] h-[69px] md:h-[60px] bg-[#EAEAEA] mx-[12px] shrink-0 rounded-full"></div>
                      
                      {/* Name & Role */}
                      <div className="flex flex-col justify-center">
                        <span className="text-[16px] font-bold text-[#171717] leading-tight">{testimonial.name}</span>
                        {testimonial.role && (
                          <span className="text-[16px] font-medium text-[#888888] leading-tight mt-[2px]">{testimonial.role}</span>
                        )}
                      </div>
                    </div>
                    
                    {/* Text */}
                    <p className="text-[18px] md:text-[16px] text-[#171717] font-medium leading-relaxed md:leading-[28px] mt-[38px] md:mt-[32px]">
                      {testimonial.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dobra 9 */}
      <section className="w-full flex flex-col items-center bg-[#F6F6F6] px-[20px] xl:px-10 py-[60px] xl:py-[100px] z-10 relative">
        <div className="w-full max-w-[1280px] flex flex-col items-center">
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-[800px] mb-[32px]">
            <h2 className="reveal title-font text-[25px] xl:text-[40px] font-bold text-[#171717] leading-[1.2] mb-[15px] xl:mb-[20px]">
              Um processo simples para<br />criar suas miniaturas
            </h2>
            <p className="reveal text-[15px] xl:text-[18px] text-[#5B5B5B] font-medium leading-relaxed xl:h-[81.5px]">
              Um fluxo pensado para manter suas thumbnails<br className="hidden xl:block" />em movimento, sem te atrasar.
            </p>
          </div>

          {/* Cards Container */}
          <div className="flex flex-col xl:flex-row gap-[15px] w-full items-center justify-center mb-[32px]">
            {dobra9Cards.map((item, index) => (
              <div 
                key={index} 
                className={`reveal flex flex-col w-full max-w-[350px] xl:max-w-none xl:w-[306px] ${['h-[195px]', 'h-[210px]', 'h-[210px]', 'h-[200px]'][index]} md:h-[190px] xl:h-[235px] bg-white rounded-[20px] overflow-hidden shadow-sm border border-[#EAEAEA] p-[12px] xl:pb-[17px]`}
              >
                {/* Icon */}
                <div className="w-[80px] h-[80px] xl:w-[100px] xl:h-[100px] rounded-[16px] overflow-hidden bg-[#F4F4F4] shrink-0 mb-[12px] flex items-center justify-center">
                  <item.icon />
                </div>

                {/* Text Content */}
                <div className="flex flex-col">
                  <h3 className="text-[18px] xl:text-[20px] font-bold text-[#171717] leading-snug mb-[4px] xl:mb-[8px]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] text-[#5B5B5B] leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="reveal w-full sm:w-auto">
            <button 
              className="group relative flex items-center justify-center gap-3 md:gap-4 md:hover:gap-8 rounded-full px-6 py-4 md:px-8 md:hover:px-12 md:py-5 text-[14px] md:text-[16px] font-extrabold text-white tracking-wide transition-all duration-500 ease-out md:hover:scale-105 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] w-full sm:w-auto"
              onClick={() => window.open('https://wa.me/5521971428453', '_blank')}
            >
              {/* Borda em Degradê (3px) */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#2C2C2C] to-[#585858] transition-all duration-500 ease-out"></div>
            
            {/* Fundo Interno Escuro em Degradê */}
            <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#161616] to-[#414141] transition-all duration-500 ease-out"></div>
            
            {/* Texto do Botão */}
            <span className="relative z-10 mt-[2px]">Trabalhe conosco</span>
            
            {/* Seta Longa com Degradê */}
            <svg 
              className="relative z-10 w-[80px] md:w-[140px] md:group-hover:w-[170px] transition-all duration-500 ease-out md:group-hover:translate-x-2" 
              viewBox="0 0 112 10" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="arrow-gradient-d9" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#414141" stopOpacity="0" />
                  <stop offset="50%" stopColor="#414141" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#F6F6F6" stopOpacity="1" />
                </linearGradient>
              </defs>
              <path 
                d="M0 5H110 M104 1L110 5L104 9" 
                stroke="url(#arrow-gradient-d9)" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Dobra 10 - FAQ */}
      <section id="faq" className="w-full flex flex-col items-center bg-[#F6F6F6] px-[20px] xl:px-10 py-[60px] xl:py-[100px] z-10 relative">
        <div className="w-full max-w-[1280px] flex flex-col lg:flex-row items-start justify-between">
          {/* Left Content - Header */}
          <div className="flex flex-col items-start text-left max-w-[400px] mb-[32px] lg:mb-0 lg:sticky lg:top-0 lg:self-start">
            <h2 className="reveal title-font text-[32px] xl:text-[40px] font-bold leading-[1.1] mb-[15px] xl:mb-[20px]">
              <span className="text-[#171717]">Perguntas</span><br />
              <span className="text-[#5B5B5B]">Frequentes</span>
            </h2>
            <p className="reveal text-[15px] xl:text-[18px] text-[#5B5B5B] font-medium leading-relaxed">
              Tem alguma dúvida? Fale conosco
            </p>
          </div>

          {/* Right Content - FAQ Items */}
          <div className="flex flex-col w-full lg:w-[615px] gap-[10px]">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index}
                  className="reveal w-full bg-white rounded-[16px] overflow-hidden shadow-sm border border-[#EAEAEA] transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between px-[24px] py-[20px] min-h-[70px] xl:min-h-[75px] text-left"
                  >
                    <span className="text-[16px] lg:text-[18px] font-bold text-[#171717] pr-[16px]">
                      {faq.question}
                    </span>
                    <div 
                      className={`shrink-0 flex items-center justify-center w-[24px] h-[27px] transition-transform duration-300 ease-in-out ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                    >
                      <ChevronDown className="w-6 h-6 text-[#171717]" strokeWidth={2} />
                    </div>
                  </button>
                  
                  {/* Answer Content */}
                  <div 
                    className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-[24px] pb-[20px] text-[16px] xl:text-[18px] text-[#5B5B5B] leading-relaxed">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dobra 11 */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="w-full flex flex-col items-center bg-[#F6F6F6] px-[20px] xl:px-10 py-[60px] xl:py-[100px] z-10 relative overflow-hidden"
      >
        <div className="w-full max-w-[1280px] flex flex-col items-center relative">
          
          {/* Desktop Layout */}
          <div className="hidden xl:flex flex-col items-center w-full relative min-h-[650px]">
            {/* Title */}
            <h2 className="reveal title-font text-[37px] font-bold text-[#171717] leading-[38px] text-center w-[501px] h-[150px] z-40 relative xl:mt-[60px] xl:pt-0 xl:ml-0">
              Vamos dar às suas<br />miniaturas a atenção<br />que elas merecem
            </h2>

            {/* Central Card */}
            <div className="reveal w-[380.4px] h-[205.4px] mt-[17px] bg-[#222222] rounded-[20px] shadow-xl z-40 relative flex items-center justify-center overflow-hidden border border-[#333]">
              <img src="https://i.imgur.com/iUJm3dO.jpeg" alt="Central" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>

            {/* Left Cards */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[343.4px] h-[192px] z-20">
              {/* Card 4 (Top) */}
              <motion.div 
                variants={{
                  hidden: { y: 500, x: 0, rotate: 0 },
                  visible: { y: -201, x: 30, rotate: 8, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                }}
                className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-10 border border-white/20"
              >
                <img src={dobra11LeftCards[3]} alt="Card L4" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
              {/* Card 3 (Middle Top) */}
              <motion.div 
                variants={{
                  hidden: { y: 500, x: 0, rotate: 0 },
                  visible: { y: -67, x: 10, rotate: 3, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                }}
                className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-20 border border-white/20"
              >
                <img src={dobra11LeftCards[2]} alt="Card L3" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
              {/* Card 2 (Middle Bottom) */}
              <motion.div 
                variants={{
                  hidden: { y: 500, x: 0, rotate: 0 },
                  visible: { y: 67, x: -10, rotate: -2, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                }}
                className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-30 border border-white/20"
              >
                <img src={dobra11LeftCards[1]} alt="Card L2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
              {/* Card 1 (Bottom) */}
              <motion.div 
                variants={{
                  hidden: { y: 500, x: 0, rotate: 0 },
                  visible: { y: 201, x: -30, rotate: -7, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                }}
                className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-40 border border-white/20"
              >
                <img src={dobra11LeftCards[0]} alt="Card L1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            </div>

            {/* Right Cards */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[343.4px] h-[192px] z-20">
              {/* Card 4 (Top) */}
              <motion.div 
                variants={{
                  hidden: { y: 500, x: 0, rotate: 0 },
                  visible: { y: -201, x: -30, rotate: -8, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                }}
                className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-10 border border-white/20"
              >
                <img src={dobra11RightCards[3]} alt="Card R4" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
              {/* Card 3 (Middle Top) */}
              <motion.div 
                variants={{
                  hidden: { y: 500, x: 0, rotate: 0 },
                  visible: { y: -67, x: -10, rotate: -3, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                }}
                className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-20 border border-white/20"
              >
                <img src={dobra11RightCards[2]} alt="Card R3" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
              {/* Card 2 (Middle Bottom) */}
              <motion.div 
                variants={{
                  hidden: { y: 500, x: 0, rotate: 0 },
                  visible: { y: 67, x: 10, rotate: 2, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                }}
                className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-30 border border-white/20"
              >
                <img src={dobra11RightCards[1]} alt="Card R2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
              {/* Card 1 (Bottom) */}
              <motion.div 
                variants={{
                  hidden: { y: 500, x: 0, rotate: 0 },
                  visible: { y: 201, x: 30, rotate: 7, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                }}
                className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-40 border border-white/20"
              >
                <img src={dobra11RightCards[0]} alt="Card R1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
            
            {/* Desktop Button */}
            <div className="mt-[40px] z-40 relative">
              <div className="reveal w-full sm:w-auto">
                <button 
                  className="group relative flex items-center justify-center gap-3 md:gap-4 md:hover:gap-8 rounded-full px-6 py-4 md:px-8 md:hover:px-12 md:py-5 text-[14px] md:text-[16px] font-extrabold text-white tracking-wide transition-all duration-500 ease-out md:hover:scale-105 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] w-full sm:w-auto"
                  onClick={() => window.open('https://wa.me/5521971428453', '_blank')}
                >
                  {/* Borda em Degradê (3px) */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#2C2C2C] to-[#585858] transition-all duration-500 ease-out"></div>
                
                {/* Fundo Interno Escuro em Degradê */}
                <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#161616] to-[#414141] transition-all duration-500 ease-out"></div>
                
                {/* Texto do Botão */}
                <span className="relative z-10 mt-[2px]">Trabalhe conosco</span>
                
                {/* Seta Longa com Degradê */}
                <svg 
                  className="relative z-10 w-[80px] md:w-[140px] md:group-hover:w-[170px] transition-all duration-500 ease-out md:group-hover:translate-x-2" 
                  viewBox="0 0 112 10" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="arrow-gradient-d11" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#414141" stopOpacity="0" />
                      <stop offset="50%" stopColor="#414141" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#F6F6F6" stopOpacity="1" />
                    </linearGradient>
                  </defs>
                  <path 
                    d="M0 5H110 M104 1L110 5L104 9" 
                    stroke="url(#arrow-gradient-d11)" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="flex xl:hidden flex-col items-center w-full">
            <h2 className="reveal title-font text-[30px] font-bold text-[#171717] leading-[1.1] text-center mb-[40px] md:mt-[60px] md:pt-0 md:ml-0">
              Vamos dar às suas<br />miniaturas a<br />atenção que elas<br />merecem
            </h2>
            
            {/* Left Cards (Mobile) */}
            <div className="relative w-[280px] h-[473px] mb-[40px] z-20">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[155px]">
                {/* Card 4 (Top) */}
                <motion.div 
                  variants={{
                    hidden: { y: 500, x: 0, rotate: 0 },
                    visible: { y: -159, x: 30, rotate: 8, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                  }}
                  className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-10 border border-white/20"
                >
                  <img src={dobra11LeftCards[3]} alt="Card L4" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
                {/* Card 3 (Middle Top) */}
                <motion.div 
                  variants={{
                    hidden: { y: 500, x: 0, rotate: 0 },
                    visible: { y: -53, x: 10, rotate: 3, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                  }}
                  className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-20 border border-white/20"
                >
                  <img src={dobra11LeftCards[2]} alt="Card L3" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
                {/* Card 2 (Middle Bottom) */}
                <motion.div 
                  variants={{
                    hidden: { y: 500, x: 0, rotate: 0 },
                    visible: { y: 53, x: -10, rotate: -2, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                  }}
                  className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-30 border border-white/20"
                >
                  <img src={dobra11LeftCards[1]} alt="Card L2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
                {/* Card 1 (Bottom) */}
                <motion.div 
                  variants={{
                    hidden: { y: 500, x: 0, rotate: 0 },
                    visible: { y: 159, x: -30, rotate: -7, transition: { type: "spring", bounce: 0.15, duration: 1.2 } }
                  }}
                  className="absolute inset-0 rounded-[16px] overflow-hidden shadow-lg z-40 border border-white/20"
                >
                  <img src={dobra11LeftCards[0]} alt="Card L1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
              </div>
            </div>

            <div className="reveal w-full sm:w-auto">
              <button 
                className="group relative flex items-center justify-center gap-3 md:gap-4 md:hover:gap-8 rounded-full px-6 py-4 md:px-8 md:hover:px-12 md:py-5 text-[14px] md:text-[16px] font-extrabold text-white tracking-wide transition-all duration-500 ease-out md:hover:scale-105 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] w-full sm:w-auto"
                onClick={() => window.open('https://wa.me/5521971428453', '_blank')}
              >
                {/* Borda em Degradê (3px) */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#2C2C2C] to-[#585858] transition-all duration-500 ease-out"></div>
              
              {/* Fundo Interno Escuro em Degradê */}
              <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#161616] to-[#414141] transition-all duration-500 ease-out"></div>
              
              {/* Texto do Botão */}
              <span className="relative z-10 mt-[2px]">Trabalhe conosco</span>
              
              {/* Seta Longa com Degradê */}
              <svg 
                className="relative z-10 w-[80px] md:w-[140px] md:group-hover:w-[170px] transition-all duration-500 ease-out md:group-hover:translate-x-2" 
                viewBox="0 0 112 10" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="arrow-gradient-d11-mob" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#414141" stopOpacity="0" />
                    <stop offset="50%" stopColor="#414141" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#F6F6F6" stopOpacity="1" />
                  </linearGradient>
                </defs>
                <path 
                  d="M0 5H110 M104 1L110 5L104 9" 
                  stroke="url(#arrow-gradient-d11-mob)" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
              </button>
            </div>
          </div>

        </div>
      </motion.section>

      {/* Dobra 12 / Footer */}
      <section className="w-full bg-[#F6F6F6] flex flex-col items-center relative overflow-hidden min-h-[650px] xl:h-[650px] justify-end pb-[60px] xl:pb-[40px] -mt-[70px] xl:mt-0">
        
        {/* Desktop Layout */}
        <div className="hidden xl:flex flex-col items-center w-full max-w-[1280px] h-full relative justify-end">
          
          {/* Container interno 1280x360 */}
          <div className="w-full h-[360px] relative flex justify-center items-center mb-[80px]">
            {/* Background Text Marquee */}
            <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex w-[100vw]">
              <div className="flex animate-[scroll-left_60s_linear_infinite] w-max">
                {[...Array(2)].map((_, i) => (
                  <h1 
                    key={i}
                    className="title-font font-extrabold text-[360px] leading-none tracking-tighter select-none whitespace-nowrap pr-[80px]"
                    style={{
                      background: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      color: 'transparent'
                    }}
                  >
                    CAPAS VIRAIS &nbsp;&nbsp;&nbsp; AUMENTE A SUA TAXA DE CLIQUES &nbsp;&nbsp;&nbsp; FEITO COM IA
                  </h1>
                ))}
              </div>
            </div>

            {/* Glass Button */}
            <button 
              className="title-font font-extrabold text-[41px] text-white rounded-[100px] border-[1px] border-white/50 shadow-[0_20px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl bg-gradient-to-b from-white/40 to-white/10 hover:from-white/50 hover:to-white/20 transition-all duration-300 relative z-20 flex items-center justify-center w-[494.462px] h-[120px] -mt-[200px] ml-0"
              style={{
                transform: 'rotate(-3deg)'
              }}
            >
              SEM PHOTOSHOP
            </button>
          </div>

          {/* Bottom Cards */}
          <div className="flex gap-4 w-full justify-between">
            {/* Card 1 */}
            <div className="w-[425px] h-[80px] rounded-[100px] border-[2px] border-[#EAEAEA] flex items-center justify-center px-[60px] py-[32px] bg-transparent">
              <span className="text-[14px] font-bold text-[#171717]">@CAPASVIRAIS</span>
            </div>
            {/* Card 2 */}
            <div className="w-[425px] h-[80px] rounded-[100px] border-[2px] border-[#EAEAEA] flex items-center justify-between px-[60px] py-[32px] bg-transparent">
              <span className="text-[14px] font-bold text-[#171717]">THUMBNAILS</span>
              <span className="text-[14px] font-bold text-[#171717]">YOUTUBE</span>
              <span className="text-[14px] font-bold text-[#171717]">BRANDING</span>
            </div>
            {/* Card 3 */}
            <div className="w-[425px] h-[80px] rounded-[100px] border-[2px] border-[#EAEAEA] flex items-center justify-center px-[60px] py-[32px] bg-transparent">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#171717]">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="flex xl:hidden flex-col items-center w-full px-[20px] relative">
          
          {/* Bottom Cards (Mobile) */}
          <div className="flex flex-col gap-[14px] w-full z-10 items-center">
            {/* Card 1 */}
            <div className="w-[350px] h-[80px] rounded-[100px] border-[2px] border-[#EAEAEA] flex items-center justify-center px-[60px] py-[32px] bg-transparent">
              <span className="text-[14px] font-bold text-[#171717]">@CAPASVIRAIS</span>
            </div>
            {/* Card 2 */}
            <div className="w-[350px] h-[80px] rounded-[100px] border-[2px] border-[#EAEAEA] flex items-center justify-between px-[30px] sm:px-[60px] py-[32px] bg-transparent">
              <span className="text-[14px] font-bold text-[#171717]">THUMBNAILS</span>
              <span className="text-[14px] font-bold text-[#171717]">YOUTUBE</span>
              <span className="text-[14px] font-bold text-[#171717]">BRANDING</span>
            </div>
            {/* Card 3 */}
            <div className="w-[350px] h-[80px] rounded-[100px] border-[2px] border-[#EAEAEA] flex items-center justify-center px-[60px] py-[32px] bg-transparent">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#171717]">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </div>
          </div>

          {/* Background Text Marquee (Mobile) */}
          <div className="mt-[100px] w-full text-center z-0 flex justify-center relative h-[100px]">
            <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex w-[100vw]">
              <div className="flex animate-[scroll-left_30s_linear_infinite] w-max">
                {[...Array(2)].map((_, i) => (
                  <h1 
                    key={i}
                    className="title-font font-extrabold text-[200px] leading-none tracking-tighter select-none whitespace-nowrap pr-[40px]"
                    style={{
                      background: 'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      color: 'transparent'
                    }}
                  >
                    CAPAS VIRAIS &nbsp;&nbsp;&nbsp; AUMENTE A SUA TAXA DE CLIQUES &nbsp;&nbsp;&nbsp; FEITO COM IA
                  </h1>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </section>

    </div>
  );
}

function CardColumns() {
  return (
    <>
      {/* Column 1 - Scrolling Up */}
      <div className="flex flex-col animate-scroll-up h-max">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex flex-col gap-[9px] pb-[9px]">
            {cards1.map((src, index) => (
              <Card key={index} image={src} />
            ))}
          </div>
        ))}
      </div>

      {/* Column 2 - Scrolling Down */}
      <div className="flex flex-col animate-scroll-down h-max">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex flex-col gap-[9px] pb-[9px]">
            {cards2.map((src, index) => (
              <Card key={index} image={src} />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

function Card({ image }: { image: string; key?: React.Key }) {
  return (
    <div className="w-[390px] h-[200px] xl:w-[350px] xl:h-[196px] rounded-[15px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.15)] bg-white flex-shrink-0 relative border border-[#DADADA]">
      <img src={image} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      {/* Inner shadow to match the prompt "sombra superior e inferior na mesma cor do card" */}
      <div className="absolute inset-0 shadow-[inset_0_4px_10px_rgba(0,0,0,0.1),inset_0_-4px_10px_rgba(0,0,0,0.1)] pointer-events-none rounded-[15px]"></div>
    </div>
  );
}
