import {TopNav} from '@/components/core'
import {Badge} from '@/components/ui/badge'

// Badge is already a simple component, so we just re-export it
// The registry will use Badge directly with different props for variants

// TopNav is also simple enough to use directly
// We just export references for the registry

export {Badge, TopNav}
