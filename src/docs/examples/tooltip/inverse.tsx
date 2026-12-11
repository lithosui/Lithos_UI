import { Tooltip, TooltipTrigger, TooltipContent } from '../../../components/ui/Tooltip'
import { Button } from '../../../components/ui/Button'

export const InverseExample = () => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="solid" intent="default">
          Inverse
        </Button>
      </TooltipTrigger>
      <TooltipContent variant="solid">
        <p>Solid high-contrast variant</p>
      </TooltipContent>
    </Tooltip>
  )
}
