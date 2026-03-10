import React from 'react';
import Home from './pages/home';
// import { Route } from 'react-router-dom';
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom';
import MainLayout from './layout/MainLayout';

const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route element={<MainLayout />}>
        <Route path='/' element={<Home />} />
        {/* <Route path='*' element={<PageNotFaund />} /> */}
        {/* <Route path='aksiya' element={<Aksiya />} /> */}
        {/* <Route path='narxlar' element={<Narxlarjadvali />} />
        <Route path='kontakt' element={<Kontakt />} /> */}
        {/* <Route path='okompany' element={<Okompany />}>
          <Route path='kamanda' element={<Kamanda />} />
          <Route path='bizhaqimizda' element={<Bizhaqimizda />} />
        </Route> */}
      </Route>
    )
  );

  return (
    <RouterProvider router={router} />
  );
}

export default App;
