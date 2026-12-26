import type { ClientModule } from 'claude-code'

type Props = { isBusy: boolean; tick: number }

// Dark shades the chip's pattern drifts through; the word stays one bright colour so it stands out (Tyler, 2026-12-26).
const DARK = ['#3B0D18', '#3D1F08', '#33300A', '#0F3319', '#0A2E2A', '#0D2444', '#241238', '#34173F']
const CHIP = '#0B0F14'
const WORD = '#FFD75F'
const MARKS = ['░', '▒', '▚', '▞', '▓', '╱', '╲', '·']
// A different mark and shade for each cell on every redraw.
const cell = (tick: number, i: number) => ({ mark: MARKS[(tick * 3 + i * 5) % MARKS.length]!, shade: DARK[(tick * 5 + i * 3) % DARK.length]! })

// A clickable "Optimize" label, bright on a dark shifting pattern; a click (or Return once focused) posts a press.
const OptimizeButton: ClientModule<Props> = (props, surface) => {
  const { Box, Text } = surface.elements

  surface.onPointer(event => {
    if (event.type === 'up' && event.button === 'left') surface.post({ press: true })
  })
  surface.onKey(event => {
    if (event.key === 'return' || event.key === ' ') surface.post({ press: true })
  })

  const label = props.isBusy ? 'Optimizing…' : 'Optimize'

  const edge = (side: number) => [0, 1, 2].map(i => {
    const { mark, shade } = cell(props.tick, side + i)
    return <Text color={DARK[(props.tick + side + i + 4) % DARK.length]} backgroundColor={shade}>{mark}</Text>
  })

  return (
    <Box borderStyle="round" borderColor={DARK[props.tick % DARK.length]} backgroundColor={CHIP}>
      {edge(0)}
      <Text bold color={WORD} backgroundColor={CHIP}>{` ${label} `}</Text>
      {edge(3)}
    </Box>
  )
}

export default OptimizeButton
