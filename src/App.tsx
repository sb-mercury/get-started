import {Layout, PageContainer} from '@/components/core'
import {ToastProvider} from '@/components/ui/toast'
import {DataProvider} from '@/context/DataContext'
import {
  AccountDetail,
  BillPay,
  BorderRadiusGallery,
  Cards,
  ColorsGallery,
  Command,
  ComponentDetail,
  ComponentGallery,
  Dashboard,
  DesignSystemOverview,
  Insights,
  Recipients,
  Tasks,
  Transactions,
  TypographyGallery,
  VisualTestPage,
} from '@/pages'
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
  return (
    <DataProvider>
      <ToastProvider>
        <BrowserRouter>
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
              <Route path="/dashboard" element={<Navigate to="/home" replace />} />
              <Route
                path="/home"
                element={
                  <PageContainer fullWidth className="py-8">
                    <Dashboard />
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
                  <div className="py-6">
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
                path="/accounts/:accountId"
                element={
                  <PageContainer fullWidth={false} className="py-8">
                    <AccountDetail />
                  </PageContainer>
                }
              />
              <Route
                path="/payments/recipients"
                element={
                  <PageContainer fullWidth={false} className="py-8">
                    <Recipients />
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
              <Route path="/command" element={<Command />} />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </DataProvider>
  )
}

export default App
