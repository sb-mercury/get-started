import {faSlashForward} from '@fortawesome/pro-regular-svg-icons'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import styles from '../DSBreadcrumbs.module.css'

export const DSBreadcrumbSeparator = () => (
  <li aria-hidden="true">
    <FontAwesomeIcon className={styles.divider} icon={faSlashForward} />
  </li>
)
