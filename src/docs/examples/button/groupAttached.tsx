import { Button, ButtonGroup } from '../../../components/ui/Button'

export const AttachedButtonGroupExample = () => (
  <ButtonGroup attached>
    <Button variant="outlined" intent="default">
      Cancel
    </Button>
    <Button variant="solid">Save Changes</Button>
  </ButtonGroup>
)
