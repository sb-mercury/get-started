import {Layout, PageContainer} from '@/components/core'
import {DataProvider} from '@/context/DataContext'
import {OnboardingProvider} from '@/context/OnboardingContext'
import {ThemeProvider} from '@/context/ThemeContext'
import {ToastProvider} from '@/context/ToastContext'
import {UIProvider} from '@/context/UIContext'
import {FlowProvider} from '@/features/flows'
import {
  AccountDetail,
  BillPay,
  BorderRadiusGallery,
  Cards,
  CardsForTeams,
  ColorsGallery,
  Command,
  ComponentDetail,
  ComponentGallery,
  Dashboard,
  DesignerGuide,
  DesignSystemOverview,
  FundAccount,
  IconsGallery,
  Insights,
  Invoicing,
  InvoicingGetStarted,
  Onboarding,
  Payments,
  PlaceholderPage,
  Recipients,
  Tasks,
  TaxesFiling,
  Transactions,
  TypographyGallery,
  VisualTestPage,
} from '@/pages'
import {Agentation} from 'agentation'
import {BrowserRouter, Navigate, Outlet, Route, Routes} from 'react-router-dom'

// Layout wrapper for main app routes
function AppLayout() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  )
}

function App() {
  const showAgentation =
    import.meta.env.DEV && !window.location.pathname.startsWith('/test-components')

  return (
    <ThemeProvider>
      <DataProvider>
        <UIProvider>
          <OnboardingProvider>
            <ToastProvider>
              <BrowserRouter>
                <FlowProvider>
                  <Routes>
                    {/* Visual test routes - rendered without Layout for isolated Playwright testing */}
                    <Route path="/test-components" element={<VisualTestPage />} />
                    <Route
                      path="/test-components/:componentId"
                      element={<VisualTestPage />}
                    />
                    <Route
                      path="/test-components/:componentId/:variant"
                      element={<VisualTestPage />}
                    />

                    {/* Main app routes - wrapped in Layout */}
                    <Route element={<AppLayout />}>
                      <Route path="/" element={<Navigate to="/home" replace />} />
                      <Route
                        path="/dashboard"
                        element={<Navigate to="/home" replace />}
                      />
                      <Route
                        path="/home"
                        element={
                          <PageContainer fullWidth className="py-8">
                            <Dashboard />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/fund-account"
                        element={
                          <PageContainer fullWidth className="py-8">
                            <FundAccount />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/components"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <DesignSystemOverview />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/components/list"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <ComponentGallery />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/components/:componentId"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <ComponentDetail />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/typography"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <TypographyGallery />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/colors"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <ColorsGallery />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/border-radius"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <BorderRadiusGallery />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/icons"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <IconsGallery />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/designer-guide"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <DesignerGuide />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/onboarding"
                        element={
                          <PageContainer fullWidth className="py-8">
                            <Onboarding />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/tasks"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <Tasks />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/transactions"
                        element={
                          <div className="py-6">
                            <Transactions />
                          </div>
                        }
                      />
                      <Route
                        path="/transactions/insights"
                        element={
                          <div className="pb-6">
                            <Insights />
                          </div>
                        }
                      />
                      <Route
                        path="/cards"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <Cards />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/cards/teams"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <CardsForTeams />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/capital"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <PlaceholderPage title="Capital" />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/accounts"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <PlaceholderPage title="Accounts" />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/accounts/:accountId"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <AccountDetail />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/payments"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <Payments />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/payments/recipients"
                        element={
                          <div className="py-6">
                            <Recipients />
                          </div>
                        }
                      />
                      <Route
                        path="/payments/taxes"
                        element={
                          <PageContainer fullWidth className="py-8">
                            <TaxesFiling />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/payments/wire-drawdowns"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <PlaceholderPage title="Wire Drawdowns" />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/payments/ach-authorizations"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <PlaceholderPage title="ACH Authorizations" />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/workflows/bill-pay"
                        element={
                          <div className="py-6">
                            <BillPay />
                          </div>
                        }
                      />
                      <Route
                        path="/workflows/invoicing"
                        element={
                          <div className="py-6">
                            <Invoicing />
                          </div>
                        }
                      />
                      <Route
                        path="/workflows/invoicing/get-started"
                        element={
                          <div className="py-6">
                            <InvoicingGetStarted />
                          </div>
                        }
                      />
                      <Route
                        path="/workflows/invoicing/recurring"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <PlaceholderPage title="Recurring" />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/workflows/invoicing/catalog"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <PlaceholderPage title="Catalog" />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/workflows/invoicing/customers"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <PlaceholderPage title="Customers" />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/workflows/reimbursements"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <PlaceholderPage title="Reimbursements" />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/workflows/books"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <PlaceholderPage title="Books" />
                          </PageContainer>
                        }
                      />
                      <Route
                        path="/workflows/accounting"
                        element={
                          <PageContainer fullWidth={false} className="py-8">
                            <PlaceholderPage title="Accounting" />
                          </PageContainer>
                        }
                      />
                      <Route path="/command" element={<Command />} />
                      <Route path="*" element={<Navigate to="/home" replace />} />
                    </Route>
                  </Routes>
                </FlowProvider>
              </BrowserRouter>
              {showAgentation && <Agentation endpoint="http://localhost:4747" />}
            </ToastProvider>
          </OnboardingProvider>
        </UIProvider>
      </DataProvider>
    </ThemeProvider>
  )
}

export default App
