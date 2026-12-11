import { Marquee } from '../../../components/ui/Marquee'

export const MarqueeAccentExample = () => (
  <Marquee variant="solid" intent="accent">
    <span className="font-mono font-black text-sm uppercase tracking-wider">BRAND ACCENT ALERT</span>
    <span className="font-mono text-xs">▲</span>
    <span className="font-bold text-sm uppercase">AUTOMATED FOREGROUND CONTRAST</span>
    <span className="font-mono text-xs">▲</span>
    <span className="font-mono font-bold text-sm uppercase tracking-wide">HIGH-IMPACT ANNOUNCEMENT</span>
    <span className="font-mono text-xs">▲</span>
  </Marquee>
)
