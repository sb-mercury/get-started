/**
 * Design System — Tab Bar
 * Migrated from mercury-web/src/design-system/DSTabBar/
 */
import DSText from '@/design-system/DSText/DSText'
import * as M from '@/utils/Map'
import {safelyOr} from '@/utils/safely'
import * as S from '@/utils/Set'
import type {SetCreationParameter} from '@/utils/Set'
import classnames from 'classnames'
import React from 'react'
import styles from './DSTabBar.module.css'

export interface IDSTabBarProps<Choice extends string> {
  orderedHumanChoices: Record<Choice, React.ReactNode>
  selected: Choice | undefined
  classNames?: {
    selected?: string
    tab?: string
    wrapper?: string
  }
  hiddenChoices?: SetCreationParameter<Choice>
  disabledChoices?: SetCreationParameter<Choice>
  vertical?: boolean
  sequential?: boolean
  onSelect?: (choice: Choice) => void
}

const DSTabBar = <Choice extends string>({
  orderedHumanChoices,
  onSelect,
  selected,
  vertical = false,
  sequential = false,
  classNames: classes,
  ...props
}: IDSTabBarProps<Choice>) => {
  const hiddenChoices = safelyOr(props.hiddenChoices, S.create, new Set<Choice>())
  const disabledChoices = safelyOr(
    props.disabledChoices,
    S.create,
    new Set<Choice>(),
  )
  const orderedMap = M.fromRecord(orderedHumanChoices)

  const selectedIndex = safelyOr(
    selected,
    c => [...orderedMap.keys()].indexOf(c),
    -1,
  )

  return (
    <div
      className={classnames(
        vertical ? styles.dsTabViewVertical : styles.dsTabView,
        classes?.wrapper,
      )}
    >
      {M.mapEntries<React.ReactNode, Choice, React.ReactNode>(
        (human, choice, index) => {
          if (hiddenChoices.has(choice)) {
            return null
          }

          const isSelected = selected === choice
          const isDisabled =
            (sequential && index > selectedIndex) || disabledChoices.has(choice)

          return (
            <DSTabBarTab
              key={choice}
              choice={choice}
              humanChoice={human}
              isSelected={isSelected}
              isDisabled={isDisabled}
              isVertical={vertical}
              onSelect={() => !isDisabled && !isSelected && onSelect?.(choice)}
              className={classnames(
                classes?.tab,
                isDisabled && styles.disabled,
                isSelected && classes?.selected,
              )}
            />
          )
        },
        orderedMap,
      )}
    </div>
  )
}

interface IDSTabBarTabProps<Choice extends string> {
  choice: Choice
  humanChoice: React.ReactNode
  className?: string
  isSelected: boolean
  isVertical?: boolean
  isDisabled?: boolean
  onSelect?: () => void
}

const DSTabBarTab = <Choice extends string>({
  choice,
  className,
  humanChoice,
  isSelected,
  isVertical = false,
  isDisabled = false,
  onSelect,
}: IDSTabBarTabProps<Choice>) => (
  <DSText
    tag="div"
    key={choice}
    size={
      isVertical
        ? isSelected
          ? 'body-default-demi'
          : 'body-default'
        : 'body-secondary'
    }
    className={classnames(
      className,
      styles.dsTabViewTab,
      isSelected && styles.selected,
    )}
    aria-disabled={isDisabled}
    onClick={onSelect}
  >
    {humanChoice}
  </DSText>
)

DSTabBar.displayName = 'DSTabBar'

export default DSTabBar
