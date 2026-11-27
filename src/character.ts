import type { NexaCharacter } from '@/components/ui/nexa-canvas-hero'

export const CHARACTER: NexaCharacter = {
  src: './character/designer.webp',
  accentMaskSrc: './character/accent-mask.webp',
  pupilSrc: './character/pupil.webp',
  width: 1351,
  height: 1164,
  alt: 'Illustrated designer in a black hoodie',
  eyes: [
    {
      id: 'left',
      box: [578, 265, 630, 296],
      rest: [606, 283.5],
      iris: 32,
      outline: [
        [578.7, 280],
        [583.3, 272.5],
        [591.7, 267.5],
        [601.7, 265.3],
        [611.7, 265.8],
        [620.8, 268.3],
        [626.7, 273.3],
        [629.2, 278.7],
        [627.5, 285],
        [621.7, 290.8],
        [613.3, 294.7],
        [601.7, 295.3],
        [590, 293.3],
        [581.7, 288.3]
      ]
    },
    {
      id: 'right',
      box: [685, 255, 733, 284],
      rest: [704.5, 269],
      iris: 33,
      outline: [
        [685.3, 273.3],
        [688.3, 265.8],
        [695, 259.2],
        [705, 255.3],
        [715, 255.8],
        [724.2, 260],
        [730, 265.8],
        [732.5, 270.8],
        [730, 276.7],
        [722.5, 280.8],
        [711.7, 283],
        [700, 282.5],
        [690.8, 279.2]
      ]
    }
  ]
}
