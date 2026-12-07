import { Button } from '../../../components/ui/Button'
import { IconDownload, IconExternalLink, IconTrash } from '../../../components/ui/icons'

export const WithButtonExample = () => {
  return (
    <div className="flex flex-wrap items-center space-x-4">
      <Button variant="solid" iconLeft={<IconDownload size={16} />}>
        Download
      </Button>
      <Button variant="outlined" intent="default" iconRight={<IconExternalLink size={16} />}>
        Visit Docs
      </Button>
      <Button variant="outlined" intent="accent" iconLeft={<IconTrash size={16} />}>
        Delete
      </Button>
    </div>
  )
}
