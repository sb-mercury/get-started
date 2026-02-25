/**
 * Design System — DSCopyableText
 * Migrated from mercury-web/src/design-system/DSCopyableText/
 *
 * Stripped: analyticsEvent, useAnalytics, devlog, safely(), dataTestIds.
 * Replaced DSExternalLink with plain <a>.
 * Replaced DSLinkText usage (not needed — only text/href variants).
 */

import {DSUnstyledButton} from '@/design-system/DSButton/Subcomponents/DSUnstyledButton'
import type {DSTextProps} from '@/design-system/DSText/DSText'
import DSText from '@/design-system/DSText/DSText'
import DSTooltip from '@/design-system/DSTooltip/DSTooltip'
import {copyTextToClipboard} from '@/design-system/shared/utils/copyTextToClipboard'
import {faCopy} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import classnames from 'classnames'
import React, {useId, useState} from 'react'
import {tooltipStatusMessages} from './constants'
import type {CopyStatus} from './types'
import styles from './DSCopyableText.module.css'

type TBaseCopyableTextProps = {
  children?: React.ReactNode
  classNames?: {
    wrapper?: string
    label?: string
  }
  label: string
  hideLabel?: boolean
}

interface ITextValueProps extends TBaseCopyableTextProps, Pick<DSTextProps, 'tag'> {
  text: string
}

interface ILinkValueProps extends TBaseCopyableTextProps {
  href: string
  newTab?: boolean
}

export type TDSCopyableTextProps =
  | (ILinkValueProps & {text?: never})
  | (ITextValueProps & {href?: never})

const DSCopyableText = ({
  children,
  classNames,
  href,
  label,
  hideLabel = false,
  text,
  ...restProps
}: TDSCopyableTextProps) => {
  const uniqueId = useId()
  const labelId = `label-${uniqueId}`

  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')

  const tooltipContent = tooltipStatusMessages[copyStatus]

  const handleClickCopy = async () => {
    try {
      if (href !== undefined) {
        await copyTextToClipboard(href)
      } else if (text !== undefined) {
        await copyTextToClipboard(text)
      } else {
        setCopyStatus('error')
        return
      }
      setCopyStatus('success')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <div className={classnames(styles.wrapper, classNames?.wrapper)}>
      <DSText
        className={classnames(
          styles.copyableTextLabel,
          hideLabel && styles.hidden,
          classNames?.label,
        )}
        color="text-secondary"
        id={labelId}
        size="label"
        tag="div"
      >
        {label}
      </DSText>
      <div
        aria-labelledby={labelId}
        className={styles.copyableTextContainer}
        role="group"
      >
        {href !== undefined && (
          <div className={styles.linkContainer}>
            <a
              className={classnames(
                styles.copyableValue,
                styles.copyableLink,
                styles.truncateText,
              )}
              href={href}
              {...('newTab' in restProps && restProps.newTab
                ? {target: '_blank', rel: 'noopener'}
                : {})}
            >
              {children ?? href}
            </a>
          </div>
        )}
        {text !== undefined && (
          <DSText
            className={classnames(styles.copyableValue, styles.truncateText)}
            size="body-default"
            tag="div"
            {...restProps}
          >
            {children ?? text}
          </DSText>
        )}
        <DSTooltip
          isChildFocusable
          tooltipText={tooltipContent}
          onTooltipClose={() => setCopyStatus('idle')}
        >
          <DSUnstyledButton
            aria-label={tooltipStatusMessages.idle}
            className={styles.copyableTextCopyButton}
            onClick={handleClickCopy}
          >
            <FontAwesomeIcon icon={faCopy} size="lg" className={styles.copyIcon} />
          </DSUnstyledButton>
        </DSTooltip>
      </div>
    </div>
  )
}

export default DSCopyableText
