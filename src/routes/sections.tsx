import type { RouteObject } from 'react-router';

import { lazy, Suspense } from 'react';
import { varAlpha } from 'minimal-shared/utils';
import { Outlet, Navigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';

import { AuthGuard } from 'src/auth';
import { AuthLayout } from 'src/layouts/auth';
import { DashboardLayout } from 'src/layouts/dashboard';

// ----------------------------------------------------------------------

export const CompanyPage = lazy(() => import('src/pages/company'));
export const DashboardPage = lazy(() => import('src/pages/dashboard'));
export const BlogPage = lazy(() => import('src/pages/blog'));
export const UserPage = lazy(() => import('src/pages/user'));
export const BatchPage = lazy(() => import('src/pages/batches'));
export const BatchStagesPage = lazy(() => import('src/pages/batch-stages'));
export const BatchStageDetailsPage = lazy(() => import('src/pages/batch-stage-details'));
export const BatchStageReportPage = lazy(() => import('src/pages/batch-stage-report'));
export const FinalReportPage = lazy(() => import('src/pages/final-report'));
export const SignInPage = lazy(() => import('src/pages/sign-in'));
export const RegisterPage = lazy(() => import('src/pages/register'));
export const ProductsPage = lazy(() => import('src/pages/products'));
export const Page404 = lazy(() => import('src/pages/page-not-found'));

const renderFallback = () => (
  <Box
    sx={{
      display: 'flex',
      flex: '1 1 auto',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <LinearProgress
      sx={{
        width: 1,
        maxWidth: 320,
        bgcolor: (theme) => varAlpha(theme.vars.palette.text.primaryChannel, 0.16),
        [`& .${linearProgressClasses.bar}`]: { bgcolor: 'text.primary' },
      }}
    />
  </Box>
);

export const routesSection: RouteObject[] = [
  {
    element: (
      <AuthGuard>
        <DashboardLayout>
          <Suspense fallback={renderFallback()}>
            <Outlet />
          </Suspense>
        </DashboardLayout>
      </AuthGuard>
    ),
    children: [
      // Dashboard is not ready for the MVP; land on batches instead.
      // { index: true, element: <DashboardPage /> },
      { index: true, element: <Navigate to="/batches" replace /> },
      { path: 'user', element: <UserPage /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'company', element: <CompanyPage /> },
      { path: 'batches', element: <BatchPage /> },
      { path: 'batches/:batchId/batch-stages', element: <BatchStagesPage /> },
      { path: 'batches/:batchId/batch-stages/final-report', element: <FinalReportPage /> },
      { path: 'batches/:batchId/batch-stages/:batchStageId', element: <BatchStageDetailsPage /> },
      { path: 'batches/:batchId/batch-stages/:batchStageId/report', element: <BatchStageReportPage /> },
    ],
  },
  {
    path: 'sign-in',
    element: (
      <AuthLayout>
        <SignInPage />
      </AuthLayout>
    ),
  },
  {
    path: 'register',
    element: (
      <AuthLayout>
        <RegisterPage />
      </AuthLayout>
    ),
  },
  {
    path: '404',
    element: <Page404 />,
  },
  { path: '*', element: <Page404 /> },
];
