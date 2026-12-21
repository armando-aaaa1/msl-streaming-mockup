import { Gallery } from './components/Gallery'
import { StyleSwitcher } from './components/StyleSwitcher'
import { useHashRoute } from './hooks/useHashRoute'
import { BroadcastStyle } from './styles/BroadcastStyle'
import { BrutalistStyle } from './styles/BrutalistStyle'
import { CinemaStyle } from './styles/CinemaStyle'
import { EditorialStyle } from './styles/EditorialStyle'
import { FightNightStyle } from './styles/FightNightStyle'
import { MultiverseStyle } from './styles/MultiverseStyle'
import { QuantStyle } from './styles/QuantStyle'
import { VaultStyle } from './styles/VaultStyle'
import { VhsStyle } from './styles/VhsStyle'
import { WatchPartyStyle } from './styles/WatchPartyStyle'

const STYLE_VIEWS = {
  1: BroadcastStyle,
  2: EditorialStyle,
  3: FightNightStyle,
  4: BrutalistStyle,
  5: CinemaStyle,
  6: VhsStyle,
  7: QuantStyle,
  8: WatchPartyStyle,
  9: VaultStyle,
  10: MultiverseStyle,
} as const

export default function App() {
  const { route, go } = useHashRoute()

  if (route === 'gallery') {
    return <Gallery onOpen={(id) => go(id)} />
  }

  const View = STYLE_VIEWS[route as keyof typeof STYLE_VIEWS]

  return (
    <>
      <View />
      <StyleSwitcher current={route} onGallery={() => go('gallery')} onSelect={(id) => go(id)} />
    </>
  )
}
