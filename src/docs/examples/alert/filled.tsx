import { Alert } from '../../../components/ui/Alert'

export const FilledAlertsExample = () => (
  <div className="flex flex-col w-full">
    <Alert className="mb-4" size="lg" variant="solid" title="Default">
      Structural review pending.
    </Alert>
    <Alert className="mb-4" size="lg" intent="success" variant="solid" title="Success">
      Deployment verified.
    </Alert>
    <Alert className="mb-4" size="lg" intent="warning" variant="solid" title="Warning">
      Load tolerance nearing limit.
    </Alert>
    <Alert className="mb-4" size="lg" intent="danger" variant="solid" title="Error">
      Integrity check failed.
    </Alert>
    <Alert className="mb-4" size="lg" intent="info" variant="solid" title="Info">
      Maintenance window scheduled.
    </Alert>
    <Alert size="lg" intent="accent" variant="solid" title="Accent">
      Theme accent applied.
    </Alert>
  </div>
)
