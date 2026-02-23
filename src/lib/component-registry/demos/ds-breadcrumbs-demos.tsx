import DSBreadcrumbs from '@/design-system/DSBreadcrumbs/DSBreadcrumbs'
import DSText from '@/design-system/DSText/DSText'

export const DSBreadcrumbsDefaultDemo = () => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
    <div>
      <DSText size="body-default-demi" tag="p">
        Basic (3 items)
      </DSText>
      <div style={{marginTop: 8}}>
        <DSBreadcrumbs
          path={[
            {type: 'link', label: 'Home', to: '/'},
            {type: 'link', label: 'Settings', to: '/settings'},
            {type: 'link', label: 'Profile', to: '/settings/profile'},
          ]}
        />
      </div>
    </div>

    <div>
      <DSText size="body-default-demi" tag="p">
        With elision (5 items, max 3)
      </DSText>
      <div style={{marginTop: 8}}>
        <DSBreadcrumbs
          path={[
            {type: 'link', label: 'Home', to: '/'},
            {type: 'link', label: 'Products', to: '/products'},
            {type: 'link', label: 'Category', to: '/products/cat'},
            {type: 'link', label: 'Subcategory', to: '/products/cat/sub'},
            {type: 'link', label: 'Item Details', to: '/products/cat/sub/item'},
          ]}
          maxItems={3}
        />
      </div>
    </div>

    <div>
      <DSText size="body-default-demi" tag="p">
        Read-only
      </DSText>
      <div style={{marginTop: 8}}>
        <DSBreadcrumbs
          readOnly
          path={[
            {type: 'link', label: 'Dashboard', to: '/'},
            {type: 'link', label: 'Accounts', to: '/accounts'},
            {type: 'link', label: 'Checking', to: '/accounts/checking'},
          ]}
        />
      </div>
    </div>

    <div>
      <DSText size="body-default-demi" tag="p">
        With button type
      </DSText>
      <div style={{marginTop: 8}}>
        <DSBreadcrumbs
          path={[
            {type: 'button', id: 'home', label: 'Home', onClick: () => {}},
            {type: 'button', id: 'settings', label: 'Settings', onClick: () => {}},
            {type: 'link', label: 'Current Page', to: '#'},
          ]}
        />
      </div>
    </div>
  </div>
)
