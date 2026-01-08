import { Outlet, ScrollRestoration, createBrowserRouter, createHashRouter } from 'react-router-dom';
import Mainlayout from '../layouts/MainLayout/MainLayout';
import CreatePage from '../pages/Create/CreatePage';
import DetailPage from '../pages/Detail/DetailPage';
import EditPage from '../pages/Edit/EditPage';
import { FontGuidePage } from '../pages/FontGuidePage';
import { LandingPage } from '../pages/LandingPage';
import MainPage from '../pages/Main/MainPage';

const Root = () => {
  return (
    <Mainlayout>
      <Outlet />
      <ScrollRestoration />
    </Mainlayout>
  );
};

export const webPath = {
  main: '/',
  intro: '/intro',
  create: '/create',
  detail: '/detail',
  edit: '/edit',
  fontGuide: '/font-guide',
  login: '/login',
  search: '/search',
  setting: '/setting',
};

const routes = [
  { path: '*', element: <div>404 Not Found</div> },
  {
    path: '/',
    element: <Root />,
    children: [
      {
        path: webPath.main,
        element: <MainPage />,
      },
      {
        path: webPath.intro,
        element: <LandingPage />,
      },
      {
        path: webPath.create,
        element: <CreatePage />,
      },
      {
        path: webPath.detail,
        element: <DetailPage />,
      },
      {
        path: webPath.edit,
        element: <EditPage />,
      },
      {
        path: webPath.fontGuide,
        element: <FontGuidePage />,
      },
    ],
  },
];

export const browserRouter = createBrowserRouter(routes);
export const hashRouter = createHashRouter(routes);
