import { StyleSheet } from 'react-native';

export const CORES = {
  // Fundos
  fundo:         '#0F0F1A', // fundo principal escuro
  fundoCard:     '#1A1A2E', // fundo de cards e seções
  fundoInput:    '#16213E', // fundo de inputs

  // Acentos principais
  roxo:          '#7C3AED', // cor primária
  roxoClaro:     '#A78BFA', // roxo mais suave (textos secundários)
  verde:         '#10B981', // sucesso, confirmação
  laranja:       '#F59E0B', // atenção, destaque
  vermelho:      '#EF4444', // erro, exclusão

  // Texto
  textoPrimario:   '#FFFFFF',
  textoSecundario: '#94A3B8',
  textoDesabilitado: '#475569',

  // Bordas e separadores
  borda:         '#1E293B',
  bordaAtiva:    '#7C3AED',

  // Status bar
  statusBar:     'light',
} as const;

export const ESPACAMENTO = {
  xs:  4,
  sm:  8,
  md:  16,
  lg:  24,
  xl:  32,
  xxl: 48,
} as const;

export const RAIO = {
  sm:   6,
  md:   12,
  lg:   20,
  pill: 999, // bordas completamente arredondadas (botões "pílula")
} as const;

export const FONTE = {
  // Tamanhos
  xs:   11,
  sm:   13,
  md:   15,
  lg:   18,
  xl:   22,
  xxl:  28,
  titulo: 34,
} as const;

export const HEADER_OPTIONS = {
  headerStyle: {
    backgroundColor: CORES.fundoCard,
  },
  headerTintColor: CORES.textoPrimario,
  headerTitleStyle: {
    fontWeight: 'bold' as const,
    fontSize: FONTE.lg,
  },
  headerShadowVisible: false,
} as const;

export const estilosGlobais = StyleSheet.create({

  // Containers
  tela: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  conteudo: {
    flex: 1,
    paddingHorizontal: ESPACAMENTO.md,
  },

  // Cards
  card: {
    backgroundColor: CORES.fundoCard,
    borderRadius: RAIO.md,
    padding: ESPACAMENTO.md,
    marginBottom: ESPACAMENTO.sm,
    borderWidth: 1,
    borderColor: CORES.borda,
  },
  cardDestacado: {
    backgroundColor: CORES.fundoCard,
    borderRadius: RAIO.md,
    padding: ESPACAMENTO.md,
    marginBottom: ESPACAMENTO.sm,
    borderWidth: 1,
    borderColor: CORES.roxo, // borda colorida para destacar
  },

  // Tipografia
  titulo: {
    fontSize: FONTE.xxl,
    fontWeight: 'bold',
    color: CORES.textoPrimario,
    marginBottom: ESPACAMENTO.sm,
  },
  subtitulo: {
    fontSize: FONTE.lg,
    fontWeight: '600',
    color: CORES.textoPrimario,
    marginBottom: ESPACAMENTO.xs,
  },
  texto: {
    fontSize: FONTE.md,
    color: CORES.textoSecundario,
    lineHeight: 22,
  },
  textoDestaque: {
    fontSize: FONTE.md,
    color: CORES.roxoClaro,
    fontWeight: '600',
  },

  // Botões
  botaoPrimario: {
    backgroundColor: CORES.roxo,
    borderRadius: RAIO.pill,
    paddingVertical: ESPACAMENTO.sm + 4,
    paddingHorizontal: ESPACAMENTO.lg,
    alignItems: 'center',
    marginTop: ESPACAMENTO.sm,
  },
  botaoPrimarioTexto: {
    color: CORES.textoPrimario,
    fontSize: FONTE.md,
    fontWeight: 'bold',
  },
  botaoSecundario: {
    borderWidth: 1,
    borderColor: CORES.roxo,
    borderRadius: RAIO.pill,
    paddingVertical: ESPACAMENTO.sm + 4,
    paddingHorizontal: ESPACAMENTO.lg,
    alignItems: 'center',
    marginTop: ESPACAMENTO.sm,
  },
  botaoSecundarioTexto: {
    color: CORES.roxoClaro,
    fontSize: FONTE.md,
    fontWeight: '600',
  },

  // Tags e badges
  tag: {
    backgroundColor: CORES.roxo + '33', // '33' = 20% de opacidade em hex
    borderRadius: RAIO.pill,
    paddingHorizontal: ESPACAMENTO.sm,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  tagTexto: {
    color: CORES.roxoClaro,
    fontSize: FONTE.xs,
    fontWeight: '600',
  },

  // Separador visual
  separador: {
    height: 1,
    backgroundColor: CORES.borda,
    marginVertical: ESPACAMENTO.md,
  },

  // Estado de carregamento / vazio
  centralizador: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: ESPACAMENTO.xl,
  },
});