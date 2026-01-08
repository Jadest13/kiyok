import { RouterProvider } from 'react-router-dom';
import { browserRouter } from '@kiyok/shared';

function App() {
  return <RouterProvider router={browserRouter} />;
}

export default App;
