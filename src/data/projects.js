import techbotInicio from '../assets/techbot-inicio.jpg'
import techbotResposta from '../assets/techbot-resposta.jpg'
import erCatalogo from '../assets/entreredes-catalogo.jpg'
import erLogin from '../assets/entreredes-login.jpg'
import erCadastro from '../assets/entreredes-cadastro.jpg'
import erComprador from '../assets/entreredes-mobile-comprador.jpg'
import erVendedor from '../assets/entreredes-mobile-vendedor.jpg'

export const profile = {
  name: 'Wesley Oliveira',
  headline: 'Engenharia de Computação · CEUMA',
  intro:
    'Transformo problemas reais em produtos digitais: do levantamento com usuários ao código. Abaixo, dois cases com telas reais.',
  email: 'wesley.profissional@proton.me',
  skills: [
    { label: 'Design Thinking', note: 'com coleta em campo' },
    { label: 'Figma', note: 'desktop e mobile' },
    { label: 'JS · React · Rust · Python · Java  · SQL', note: '' },
  ],
  about:
    'Moro em São Luís (MA) e estou no 1º período de Engenharia de Computação no CEUMA. Gosto de aprender construindo, de trabalhar em equipe e de pensar produtos a partir de quem vai usá-los.',
}

export const cases = [
  {
    id: 'techbot',
    eyebrow: 'Projeto Integrador',
    title: 'Guia do Aluno: TechBot no portal',
    problem:
      'A Central de Atendimento recebe muitas demandas repetitivas, o que sobrecarrega a operação.',
    solution:
      'Um chat dentro do portal que o aluno já usa. O TechBot responde com base em informações oficiais e encaminha à Central quando o caso exige atendimento humano.',
    bullets: [
      'Perguntas sugeridas e categorias: bolsas, matrícula, notas, estágio, TCC e editais.',
      'Resposta organizada em seções, com passo a passo e avisos.',
      'Resposta ligada à situação do aluno, como período e bolsa.',
      'Feedback “A resposta foi útil?” para melhorar o conteúdo.',
    ],
    tags: ['Figma', 'Design Thinking', 'UX de atendimento'],
    notes: [
      { label: 'Para o aluno', text: 'mais rapidez e praticidade.' },
      { label: 'Para a universidade', text: 'menos sobrecarga presencial.' },
    ],
    images: [
      { label: 'Início', src: techbotInicio, alt: 'Tela inicial do TechBot no portal do aluno' },
      { label: 'Resposta', src: techbotResposta, alt: 'Resposta do TechBot sobre renovação do ProUni' },
    ],
  },
  {
    id: 'entreredes',
    eyebrow: 'Startup · Sebrae Supernova',
    title: 'EntreRedes: pescado direto para o seu negócio',
    problem:
      'Pequenos comerciantes de pescado de São Luís precisam chegar a compradores comerciais, e a venda hoje passa por atravessadores.',
    solution:
      'Plataforma em que fornecedores vendem e restaurantes e outros negócios compram, com catálogo atualizado, pedidos simples e acompanhamento da entrega. No cadastro, cada usuário escolhe se quer comprar ou vender.',
    bullets: [
      'Cadastro com escolha entre comprar e vender pescado.',
      'Comprador: catálogo com preço por kg, disponibilidade, selos como “Fresco do dia” e filtros por tipo.',
      'Distribuidor: painel para gerir anúncios, com preço, estoque e opção de ativar ou pausar.',
      'Fluxos pensados para desktop e mobile.',
    ],
    tags: ['Figma', 'Desktop + mobile', 'Validação de ideia'],
    notes: [],
    reverse: true,
    images: [
      { label: 'Catálogo', src: erCatalogo, alt: 'Catálogo de pescados no desktop' },
      { label: 'Login', src: erLogin, alt: 'Tela de login do EntreRedes' },
      { label: 'Cadastro', src: erCadastro, alt: 'Tela de cadastro com escolha entre comprar e vender' },
      { label: 'Mobile · comprador', src: erComprador, alt: 'Catálogo do comprador no celular' },
      { label: 'Mobile · vendedor', src: erVendedor, alt: 'Painel do distribuidor no celular' },
    ],
  },
]

export const others = [
  {
    eyebrow: 'Competição',
    title: 'Maratona SBC de Programação',
    text: 'Time TechX CodeOrbit pelo CEUMA, rumo ao ICPC. Algoritmos e trabalho em equipe.',
  }
]

