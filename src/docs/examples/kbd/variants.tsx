import { Kbd } from '../../../components/ui/Kbd'

export const KbdVariants = () => {
  return (
    <div className="flex flex-wrap items-center justify-center space-x-3">
      <Kbd variant="outlined">Default</Kbd>
      <Kbd variant="solid" intent="accent">
        Accent
      </Kbd>
      <Kbd variant="outlined" intent="accent">
        Outline
      </Kbd>
      <Kbd variant="soft">Subtle</Kbd>
      <Kbd variant="solid" intent="default">
        Inverse
      </Kbd>
    </div>
  )
}
