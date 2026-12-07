import { Tooltip, TooltipTrigger, TooltipContent } from '../../../components/ui/Tooltip'
import { Button } from '../../../components/ui/Button'

export const PrimaryExample = () => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="solid">Primary</Button>
      </TooltipTrigger>
      <TooltipContent variant="solid" intent="accent">
        <p>Accent solid variant</p>
      </TooltipContent>
    </Tooltip>
  )
}
