import { Button, ButtonGroup } from '../../../components/ui/Button'

export const VerticalButtonGroupExample = () => (
  <ButtonGroup orientation="vertical">
    <Button variant="solid">Save Changes</Button>
    <Button variant="outlined" intent="default">
      Cancel
    </Button>
  </ButtonGroup>
)
