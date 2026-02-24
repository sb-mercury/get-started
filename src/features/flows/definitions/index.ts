import {billPayFlowDefinition} from './bill-pay/definition'
import {sendMoneyFlowDefinition} from './send-money/definition'

export const flowDefinitions = [sendMoneyFlowDefinition, billPayFlowDefinition]

export const flowRegistry = new Map(
  flowDefinitions.map(definition => [definition.id, definition]),
)
