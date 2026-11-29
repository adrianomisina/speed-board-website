import React from 'react'

export type ExperienceLevel = 'Iniciante' | 'Intermediário' | 'Avançado'
export type BoardCategory =
  | 'Shortboard - Performance'
  | 'Evolution'
  | 'Funboards'
  | 'Fish'
  | 'Longboards'
export type FinConfiguration = 'Biquilha' | 'Triquilha' | 'Quadriquilha'
export interface BoardDimensions {
  length: string
  width: string
  thickness: string
  volume: string
}

export interface Board {
  id: string
  name: string
  type: string
  category: BoardCategory
  finConfigurations: FinConfiguration[]
  suitableExperience: ExperienceLevel[]
  description: string
  image: string
  backImage?: string
  imageAspectRatio?: string
  imageStyle?: React.CSSProperties
  dimensions: BoardDimensions
}
//Speed Carbon
import carbonImg from './assets/images/speed_carbon_frente.png'
import carbonBackImg from './assets/images/speed_carbon_fundo.png'

//Speed Sunset Fade
import sunsetImg from './assets/images/speed_sunset_frente.png'
import sunsetBackImg from './assets/images/speed_sunset_fundo.png'

//Speed Carbon Longboard
import SpeedCarbonLongboardImg from './assets/images/speed_carbon_longboard_frente.png'
import SpeedCarbonLongboardBackImg from './assets/images/speed_carbon_longboard_fundo.png'

//Speed Write Performance
import SpeedWritePerformanceImg from './assets/images/speed_write_performance_frente.png'
import SpeedWritePerformanceBackImg from './assets/images/speed_write_performance_fundo.png'

//Speed Performance Blue
import blueImg from './assets/images/speed_performance_blue_frente.png'
import blueBackImg from './assets/images/speed_performance_blue_fundo.png'

//Speed Yellow Fish
import yellowFishImg from './assets/images/speed_yellow_fish_frente.png'
import yellowFishBackImg from './assets/images/speed_yellow_fish_fundo.png'

//Speed Write Fish
import SpeedWriteFishImg from './assets/images/speed_write_fish_frente.png'
import SpeedWriteFishBackImg from './assets/images/speed_write_fish_fundo.png'

//Speed EVH Eruption
import frankensteinImg from './assets/images/speed_evh_frente.png'
import frankensteinBackImg from './assets/images/speed_evh_fundo.png'

//Speed Raibow Gradient
import SpeedRaibowGradienteImg from './assets/images/speed_raibow_gradient_frente.png'
import SpeedRaibowGradienteBackImg from './assets/images/speed_raibow_gradient_fundo.png'

//Speed Pink Swallow
import pinkSwallowImg from './assets/images/speed_pink_swallow_frente.png'
import pinkSwallowBackImg from './assets/images/speed_pink_swallow_fundo.png'

//Speed Gradient Storm

//Speed Pink and Blue Gradient
import SpeedPinkBlueGradientImg from './assets/images/speed_pink_and_blue_frente.png'
import SpeedPinkBlueGradientBackImg from './assets/images/speed_pink_and_blue_fundo.png'

//Speed Write Blue Border
import SpeedWriteBlueBorderImg from './assets/images/speed_write_blue_border_frente.png'
import SpeedWriteBlueBorderBackImg from './assets/images/speed_write_blue_border_fundo.png'

//Speed Flash Fish
import SpeedFlashFishImg from './assets/images/fish-flash-frente.png'
import SpeedFlashFishBackImg from './assets/images/fish-flash-fundo.png'

//Speed Fish White Black Half Carbon
import SpeedFishWhiteBlackHalfCarbonImg from './assets/images/fish-white-black-half-carbon-frente.png'
import SpeedFishWhiteBlackHalfCarbonBackImg from './assets/images/fish-white-black-half-carbon-fundo.png'

//Speed Yellow Blue Fish
import SpeedYellowBlueFishImg from './assets/images/fish-yellow-blue-frente.png'
import SpeedYellowBlueFishBackImg from './assets/images/fish-yellow-blue-fundo.png'

//Speed Storm Gradient
import SpeedStormGradientImg from './assets/images/speed_storm_gradient_frente.png'
import SpeedStormGradientBackImg from './assets/images/speed_storm_gradient_fundo.png'

//Speed Tank Funboard
import SpeedTankFunboardImg from './assets/images/speed_thank_funboard_frente.png'
import SpeedTankFunboardBackImg from './assets/images/speed_thank_funboard_fundo.png'

//Speed Mini Tank Yellow Funboard
import SpeedMiniTankYellowFunboardImg from './assets/images/speed_mini_tank_yellow_fun_frente.png'
import SpeedMiniTankYellowFunboardBackImg from './assets/images/speed_mini_tank_yellow_fun_fundo.png'

//Speed Mini Tank Sunburst Funboard
import SpeedMiniTankSunburstFunboardImg from './assets/images/speed_mini_tank_sunburst_frente.png'
import SpeedMiniTankSunburstFunboardBackImg from './assets/images/speed_mini_tank_sunburst_fundo.png'

//Speed Turbo
import SpeedTurboImg from './assets/images/speed_turbo_frente.png'
import SpeedTurboBackImg from './assets/images/speed_turbo_fundo.png'

//Speed Solemar Longboard
import SpeedSolemarLongboardImg from './assets/images/speed_solemar_longboard_frente.png'
import SpeedSolemarLongboardBackImg from './assets/images/speed_solemar_longboard_fundo.png'

//Speed Solemar Performance
import SpeedSolemarPerformanceImg from './assets/images/speed_solemar_performance_frente.png'
import SpeedSolemarPerformanceBackImg from './assets/images/speed_solemar_performance_fundo.png'

export const boardsData: Board[] = [
  {
    id: 'spd-001',
    name: 'Speed Carbon',
    type: 'Shortboard',
    category: 'Shortboard - Performance',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Design minimalista em preto sólido de fibra de carbono. Leveza e velocidade extrema.',
    image: carbonImg,
    backImage: carbonBackImg,
    dimensions: {
      length: '5\'8" a 6\'2"',
      width: '18 3/4" a 19 1/2"',
      thickness: '2 1/4" a 2 5/8"',
      volume: '26L a 31L'
    }
  },
  {
    id: 'spd-002',
    name: 'Speed Sunset Fade',
    type: 'Evolution, Shortboard',
    category: 'Evolution',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Um visual marcante com degradê de rosa, laranja e amarelo com bordas pretas e fundo de carbono. Ideal para quem busca estilo e performance.',
    image: sunsetImg,
    backImage: sunsetBackImg,
    dimensions: {
      length: '6\'4" a 7\'2"',
      width: '20 1/2" a 22"',
      thickness: '2 1/2" a 3"',
      volume: '38L a 48L'
    }
  },
  {
    id: 'spd-003',
    name: 'Speed Carbon Longboard',
    type: 'Longboard',
    category: 'Longboards',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Iniciante', 'Intermediário', 'Avançado'],
    description:
      'Longboard progressivo ideal para quem gosta de manobrar e fazer pouco bico excelente para todos os tipos de mar com um rock baixo ela tem muita velocidade e muita rapidez na troca de borda',
    image: SpeedCarbonLongboardImg,
    backImage: SpeedCarbonLongboardBackImg,
    imageAspectRatio: '738 / 1600',
    dimensions: {
      length: '9\'0" a 9\'6"',
      width: '20" a 22 1/2"',
      thickness: '4" a 4 1/2"',
      volume: '50L a 82L'
    }
  },
  {
    id: 'spd-004',
    name: 'Speed Write Performance',
    type: 'Evolution, Shortboard',
    category: 'Evolution',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Speed Write Performance com design minimalista e clássico. Leveza e velocidade extrema para pranchas de performance.',
    image: SpeedWritePerformanceImg,
    backImage: SpeedWritePerformanceBackImg,
    dimensions: {
      length: '5\'8" a 6\'2"',
      width: '18 3/4" a 19 1/2"',
      thickness: '2 1/4" a 2 5/8"',
      volume: '26L a 31L'
    }
  },
  {
    id: 'spd-005',
    name: 'Speed Performance Blue',
    type: 'Shortboard',
    category: 'Shortboard - Performance',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Prancha de performance com design moderno na tonalidade azul com bordas laranja. Ideal para alta velocidade.',
    image: blueImg,
    backImage: blueBackImg,
    dimensions: {
      length: '5\'6" a 6\'0"',
      width: '18 1/4" a 19"',
      thickness: '2 1/8" a 2 1/2"',
      volume: '24L a 29L'
    }
  },
  {
    id: 'spd-006',
    name: 'Speed Yellow Fish',
    type: 'Fish / Hybrid',
    category: 'Fish',
    finConfigurations: ['Biquilha', 'Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Fundo e deck em amarelo vibrante. Design de fish clássico para surf solto e divertido.',
    image: yellowFishImg,
    backImage: yellowFishBackImg,
    dimensions: {
      length: '5\'4" a 5\'10"',
      width: '19 1/2" a 20 1/2"',
      thickness: '2 3/8" a 2 5/8"',
      volume: '28L a 34L'
    }
  },
  {
    id: 'spd-007',
    name: 'Speed Write Fish',
    type: 'Shortboard',
    category: 'Fish',
    finConfigurations: ['Biquilha', 'Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Speed Write Fish com design minimalista e clássico. Leveza e velocidade extrema para pranchas de performance.',
    image: SpeedWriteFishImg,
    backImage: SpeedWriteFishBackImg,
    dimensions: {
      length: '5\'10" a 6\'4"',
      width: '18 3/4" a 19 3/4"',
      thickness: '2 5/16" a 2 5/8"',
      volume: '27L a 32L'
    }
  },
  {
    id: 'spd-008',
    name: 'Speed EVH Eruption',
    type: 'Shortboard',
    category: 'Shortboard - Performance',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Avançado'],
    description:
      'Design icônico inspirado na guitarra do Eddie Van Halen. Pura atitude e performance radical.',
    image: frankensteinImg,
    backImage: frankensteinBackImg,
    dimensions: {
      length: '5\'11" a 6\'3"',
      width: '18 5/8" a 19 1/4"',
      thickness: '2 3/8" a 2 9/16"',
      volume: '27.5L a 31L'
    }
  },
  {
    id: 'spd-009',
    name: 'Speed Raibow Gradient',
    type: 'Shortboard',
    category: 'Shortboard - Performance',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Desino vibrante com gradiente de arco-íris. Para surfistas que buscam estilo e performance.',
    image: SpeedRaibowGradienteImg,
    backImage: SpeedRaibowGradienteBackImg,
    dimensions: {
      length: '5\'11" a 6\'3"',
      width: '18 5/8" a 19 1/4"',
      thickness: '2 3/8" a 2 9/16"',
      volume: '27.5L a 31L'
    }
  },
  {
    id: 'spd-010',
    name: 'Speed Pink Swallow',
    type: 'Shortboard / Swallow Tail',
    category: 'Fish',
    finConfigurations: ['Biquilha', 'Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Prancha rosa com design de swallow tail. Ideal para surfistas que buscam estilo e performance em ondas médias a grandes.',
    image: pinkSwallowImg,
    backImage: pinkSwallowBackImg,
    dimensions: {
      length: '5\'11" a 6\'3"',
      width: '18 5/8" a 19 1/4"',
      thickness: '2 3/8" a 2 9/16"',
      volume: '27.5L a 31L'
    }
  },
  {
    id: 'spd-011',
    name: 'Speed Pink and Blue Gradient',
    type: 'Evolution, Shortboard',
    category: 'Evolution',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description: 'Prancha performance ideal para surfistas que buscam estilo e desempenho.',
    image: SpeedPinkBlueGradientImg,
    backImage: SpeedPinkBlueGradientBackImg,
    dimensions: {
      length: '6\'8" a 7\'6"',
      width: '21" a 22"',
      thickness: '2 5/8" a 3"',
      volume: '42L a 50L'
    }
  },
  {
    id: 'spd-012',
    name: 'Speed Write Blue Border',
    type: 'Shortboard',
    category: 'Shortboard - Performance',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Prancha performance com bordas azuis vibrantes. Ideal para surfistas que buscam estilo e desempenho.',
    image: SpeedWriteBlueBorderImg,
    backImage: SpeedWriteBlueBorderBackImg,
    dimensions: {
      length: '5\'9" a 6\'2"',
      width: '18 3/4" a 19 3/8"',
      thickness: '2 5/16" a 2 9/16"',
      volume: '27L a 31L'
    }
  },
  {
    id: 'spd-013',
    name: 'Speed Flash Fish',
    type: 'Fish / Hybrid',
    category: 'Fish',
    finConfigurations: ['Biquilha', 'Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Fish versátil para surfistas intermediários e avançados, especialmente em ondas pequenas. A distribuição de volume favorece velocidade, manobras mais fáceis e conforto na remada.',
    image: SpeedFlashFishImg,
    backImage: SpeedFlashFishBackImg,
    dimensions: {
      length: '5\'0" a 6\'2"',
      width: '19 1/2" a 22 1/2"',
      thickness: '2" a 2 7/8"',
      volume: '27L a 31L'
    }
  },
  {
    id: 'spd-014',
    name: 'Speed Fish White Black Half Carbon',
    type: 'Fish / Hybrid',
    category: 'Fish',
    finConfigurations: ['Biquilha', 'Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Fish versátil com design em branco, preto e fibra de carbono. Ideal para surfistas intermediários e avançados que buscam estilo e desempenho.',
    image: SpeedFishWhiteBlackHalfCarbonImg,
    backImage: SpeedFishWhiteBlackHalfCarbonBackImg,
    dimensions: {
      length: '5\'0" a 6\'2"',
      width: '19 1/2" a 22 1/2"',
      thickness: '2" a 2 7/8"',
      volume: '27L a 31L'
    }
  },
  {
    id: 'spd-015',
    name: 'Speed Yellow Blue Fish',
    type: 'Fish / Hybrid',
    category: 'Fish',
    finConfigurations: ['Biquilha', 'Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Fish versátil com design em amarelo e azul. Ideal para surfistas intermediários e avançados que buscam estilo e desempenho.',
    image: SpeedYellowBlueFishImg,
    backImage: SpeedYellowBlueFishBackImg,
    dimensions: {
      length: '5\'0" a 6\'2"',
      width: '19 1/2" a 22 1/2"',
      thickness: '2" a 2 7/8"',
      volume: '27L a 31L'
    }
  },
  {
    id: 'spd-016',
    name: 'Speed Storm Gradient',
    type: 'Shortboard',
    category: 'Shortboard - Performance',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Prancha performance com design em gradiente de tempestade. Ideal para surfistas que buscam estilo e desempenho.',
    image: SpeedStormGradientImg,
    backImage: SpeedStormGradientBackImg,
    dimensions: {
      length: '5\'9" a 6\'2"',
      width: '18 3/4" a 19 3/8"',
      thickness: '2 5/16" a 2 9/16"',
      volume: '27L a 31L'
    }
  },
  {
    id: 'spd-017',
    name: 'Speed Tank Funboard',
    type: 'Funboard',
    category: 'Funboards',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Iniciante', 'Intermediário', 'Avançado'],
    description:
      'Funboard versátil com design em gradiente de cores. Ideal para surfistas de todos os níveis que buscam estilo e desempenho.',
    image: SpeedTankFunboardImg,
    backImage: SpeedTankFunboardBackImg,
    dimensions: {
      length: '6\'8" a 7\'6"',
      width: '21" a 22"',
      thickness: '2 5/8" a 3"',
      volume: '42L a 50L'
    }
  },
  {
    id: 'spd-018',
    name: 'Speed Mini Tank Yellow Funboard',
    type: 'Funboard',
    category: 'Funboards',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Iniciante', 'Intermediário', 'Avançado'],
    description:
      'Funboard versátil com design em amarelo vibrante. Ideal para surfistas de todos os níveis que buscam estilo e desempenho.',
    image: SpeedMiniTankYellowFunboardImg,
    backImage: SpeedMiniTankYellowFunboardBackImg,
    dimensions: {
      length: '6\'8" a 7\'6"',
      width: '21" a 22"',
      thickness: '2 5/8" a 3"',
      volume: '42L a 50L'
    }
  },
  {
    id: 'spd-019',
    name: 'Speed Mini Tank Sunburst Funboard',
    type: 'Funboard',
    category: 'Funboards',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Iniciante', 'Intermediário', 'Avançado'],
    description:
      'Funboard versátil com design em gradiente de cores sunburst. Ideal para surfistas de todos os níveis que buscam estilo e desempenho.',
    image: SpeedMiniTankSunburstFunboardImg,
    backImage: SpeedMiniTankSunburstFunboardBackImg,
    dimensions: {
      length: '6\'8" a 7\'6"',
      width: '21" a 22"',
      thickness: '2 5/8" a 3"',
      volume: '42L a 50L'
    }
  },

  {
    id: 'spd-020',
    name: 'Speed Turbo',
    type: 'Shortboard',
    category: 'Shortboard - Performance',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'A turbo é uma prancha veloz com curvas mais arredondada um bico pouco mais largo para facilitar a remada e um hacker médio para dar muita velocidade e uma boa troca de borda ideal para pessoas que querem um pouco mais conforto na remada e deixando uma rabeta performance.',
    image: SpeedTurboImg,
    backImage: SpeedTurboBackImg,
    imageAspectRatio: '1154 / 2500',
    dimensions: {
      length: '5\'5" a 6\'8"',
      width: '18" a 22"',
      thickness: '2 1/4" a 2 5/8"',
      volume: '22L a 45L'
    }
  },

  {
    id: 'spd-021',
    name: 'Speed Solemar Longboard',
    type: 'Longboard',
    category: 'Longboards',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Iniciante', 'Intermediário', 'Avançado'],
    description:
      'Longboard clássico com design elegante. Ideal para surfistas de todos os níveis que buscam estilo e desempenho.',
    image: SpeedSolemarLongboardImg,
    backImage: SpeedSolemarLongboardBackImg,
    imageAspectRatio: '738 / 1600',
    dimensions: {
      length: '9\'0" a 9\'6"',
      width: '20" a 22 1/2"',
      thickness: '4" a 4 1/2"',
      volume: '50L a 82L'
    }
  },

  {
    id: 'spd-022',
    name: 'Speed Solemar Performance',
    type: 'Shortboard',
    category: 'Shortboard - Performance',
    finConfigurations: ['Triquilha'],
    suitableExperience: ['Intermediário', 'Avançado'],
    description:
      'Prancha de performance com design elegante. Ideal para surfistas que buscam estilo e desempenho.',
    image: SpeedSolemarPerformanceImg,
    backImage: SpeedSolemarPerformanceBackImg,
    imageAspectRatio: '738 / 1600',
    dimensions: {
      length: '5\'8" a 6\'2"',
      width: '18 3/4" a 19 1/2"',
      thickness: '2 1/4" a 2 5/8"',
      volume: '26L a 31L'
    }
  }
]
export const testimonials = [
  {
    id: 't1',
    name: 'Rafael Nunes',
    role: 'Surfista de performance',
    content:
      'A Speed Carbon ficou muito leve no pé e responde rápido nas trocas de borda. Foi a prancha que eu queria para dias de onda mais cavada.'
  },
  {
    id: 't2',
    name: 'Marina Costa',
    role: 'Surfista intermediária',
    content:
      'Escolhi a Speed Sunset Fade pelo visual, mas o que me ganhou foi a remada e a flutuação. Ela deixa as marolas de verão muito mais divertidas.'
  },
  {
    id: 't3',
    name: 'João Martins',
    role: 'Longboarder iniciante',
    content:
      'A Speed Wood Longboard me deu a estabilidade que eu precisava para evoluir com tranquilidade. Hoje consigo aproveitar bem mais cada sessão.'
  },
  {
    id: 't4',
    name: 'Beatriz Almeida',
    role: 'Longboarder',
    content:
      'A Speed Carbon Longboard une uma remada muito gostosa com uma sensação leve na linha. É uma prancha elegante e muito boa de conduzir.'
  },
  {
    id: 't5',
    name: 'Diego Rocha',
    role: 'Surfista de ondas pequenas',
    content:
      'Com a Speed Yellow Fish, ondas menores deixaram de ser motivo para ficar na areia. Ela gera velocidade fácil e solta bastante nas curvas.'
  },
  {
    id: 't6',
    name: 'Luana Ferreira',
    role: 'Surfista avançada',
    content:
      'A Speed Pink Swallow tem presença no visual e segurança quando a onda ganha força. O swallow tail segura bem a linha e acelera nas manobras.'
  }
]
