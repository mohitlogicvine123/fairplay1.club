import { Suspense } from 'react'
import { Route, Routes, Navigate } from 'react-router';
import { layoutRoute, nonLayoutRoute } from './RouteConfig';
import Layout from '../layout/Layout';
import ProtectedRouting from './ProtectedRouting';

const withSuspense = (Component) => {
    return (
      <Suspense>
        <Component />
      </Suspense>
    );
};

const RouteComponent = () => {
  return (
    <>
      <Routes>
        {
          nonLayoutRoute?.protectedRoutes?.length && nonLayoutRoute?.protectedRoutes?.map((item)=> (
            <Route key={item?.path} path={item?.path} element={<Suspense><ProtectedRouting Component={item?.element}/></Suspense>}/>
          ))
        }
        {
          nonLayoutRoute?.unProtectedRoutes?.length && nonLayoutRoute?.unProtectedRoutes?.map((item)=> (
            <Route key={item?.path} path={item?.path} element={withSuspense(item?.element)}/>
          ))
        }
        <Route element={<Layout/>}>

          {/* ⭐⭐ MAIN ROOT REDIRECT ⭐⭐ */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />

          {/* PROTECTED ROUTES */}
          {layoutRoute?.protectedRoutes?.map((item)=> (
            <Route 
              key={item?.path} 
              path={item?.path} 
              element={
                <Suspense>
                  <ProtectedRouting Component={item?.element}/>
                </Suspense>
              }
            />
          ))}

          {/* UNPROTECTED ROUTES */}
          {layoutRoute?.unProtectedRoutes?.map((item)=> (
            <Route 
              key={item?.path} 
              path={item?.path} 
              element={withSuspense(item?.element)}
            />
          ))}

        </Route>

      </Routes>
    </>
  )
}

export default RouteComponent
