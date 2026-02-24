/**
 * Design System -- DSFoyerBackground
 * Migrated from mercury-web/src/design-system/DSFoyer/DSFoyerBackground/
 *
 * Full-screen background for foyer/onboarding flows. Displays
 * a Mercury logo and optional navigation in the top bar, with
 * the main content centered vertically.
 *
 * Simplifications:
 * - WebGL gradient background removed (requires @react-three).
 *   Uses CSS background color instead (--ds-background-foyer).
 * - NavigationMenu simplified to accept a display name + static
 *   dropdown items instead of UserDetails / AnyOrganization models.
 * - Maintenance banner removed (backend-specific).
 * - `safely`/`safelyOr`/`unreachableCase` removed.
 */
import DSDropdown from '@/design-system/DSDropdown/DSDropdown'
import type {IDSDropdownMenuItemProps} from '@/design-system/DSDropdown/DSDropdownMenuItem/DSDropdownMenuItem'
import DSLink from '@/design-system/DSLink/DSLink'
import DSMercuryLogo from '@/design-system/DSMercuryLogo/DSMercuryLogo'
import DSText from '@/design-system/DSText/DSText'
import {useIsPortraitPhoneOrThinner} from '@/hooks/useMediaQuery'
import classnames from 'classnames'
import type React from 'react'
import styles from './DSFoyerBackground.module.css'

// ---------------------------------------------------------------
// Navigation types
// ---------------------------------------------------------------

export type TLoggedInMenu = {
  type: 'loggedInMenu'
  /** Name shown on the dropdown button (e.g. user or org name). */
  displayName: string
  /** Items to show in the dropdown. */
  menuItems: IDSDropdownMenuItemProps[]
}

type TCTA = {
  type: 'cta'
  text: string
  link: string
}

export type TDSFoyerBackgroundNavigationOption = TLoggedInMenu | TCTA

// ---------------------------------------------------------------
// Props
// ---------------------------------------------------------------

export interface IDSFoyerBackgroundProps {
  classNames?: {
    /**
     * CSS class applied to the parent `div` that wraps all
     * of the component's children (such as your DSFoyerCard).
     */
    contentWrapper?: string

    /**
     * If this className is set, the default DSFoyerBackground
     * will not be used; a div with this class is used instead.
     */
    overrideBackground?: string

    /**
     * CSS class applied to the top bar (logo + nav).
     */
    navigationBar?: string

    /**
     * CSS class applied to the spacer div used for vertical
     * centering.
     */
    spacer?: string
  }

  /** The content displayed below the navigation. */
  children?: React.ReactNode

  /**
   * Defines the type of navigation to be displayed in the
   * top bar, if any.
   *
   * - `loggedInMenu`: Dropdown with a display name and items.
   * - `cta`: A simple link with text.
   *
   * The Mercury logo is always displayed.
   * @default undefined
   */
  navigation?: TDSFoyerBackgroundNavigationOption

  /**
   * Controls whether the Mercury logo is clickable.
   *
   * - `'home'`: Links to `/` (default)
   * - `false`: Logo is not clickable
   *
   * @default 'home'
   */
  logoClickable?: 'home' | false
}

// ---------------------------------------------------------------
// Component
// ---------------------------------------------------------------

const DSFoyerBackground = ({
  children,
  classNames,
  navigation,
  logoClickable = 'home',
}: IDSFoyerBackgroundProps) => {
  const background = classNames?.overrideBackground ? (
    <div
      className={classnames(
        styles.overrideBackground,
        classNames.overrideBackground,
      )}
    />
  ) : (
    <div className={styles.defaultBackground} />
  )

  return (
    <div className={styles.dsFoyerBGWrapper}>
      {background}
      <div className={styles.outerContentWrapper}>
        <div className={styles.threePartGridForCentering}>
          <DSFoyerBackgroundNavigationBar
            navigation={navigation}
            logoClickable={logoClickable}
            className={classNames?.navigationBar}
          />
          <div className={classNames?.contentWrapper}>{children}</div>
          <div className={classNames?.spacer} />
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------
// Navigation bar (internal)
// ---------------------------------------------------------------

const DSFoyerBackgroundNavigationBar = ({
  navigation,
  logoClickable,
  className,
}: {
  navigation: TDSFoyerBackgroundNavigationOption | undefined
  logoClickable: 'home' | false
  className: string | undefined
}) => {
  const isMobile = useIsPortraitPhoneOrThinner()

  const nav = (() => {
    if (!navigation) {
      return null
    }

    if (navigation.type === 'loggedInMenu') {
      return (
        <div className={styles.loggedInMenuWrapper}>
          <div className={styles.loggedInMenuDivider} />
          <DSDropdown
            menuButtonProps={{
              variant: {size: 'small', style: 'tertiary'},
              children: navigation.displayName,
            }}
            placement={isMobile ? 'bottom-end' : 'bottom-start'}
            dropdownMenuItems={navigation.menuItems}
          />
        </div>
      )
    }

    // cta
    return (
      <DSLink to={navigation.link} underline="never">
        {navigation.text}
      </DSLink>
    )
  })()

  return (
    <div
      className={classnames(
        styles.navigation,
        navigation?.type === 'loggedInMenu' && styles.loggedInMenu,
        className,
      )}
    >
      {logoClickable === false ? (
        <DSMercuryLogo variant="icon" />
      ) : (
        <DSLink to="/" className={styles.linkLogo}>
          <DSText className={styles.linkAccessibleLabel}>Home</DSText>
          <DSMercuryLogo variant="icon" />
        </DSLink>
      )}
      {nav}
    </div>
  )
}

export default DSFoyerBackground
