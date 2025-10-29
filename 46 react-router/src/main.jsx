import { StrictMode } from 'react'
import { RouterProvider,createBrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client'
import App from './routes/App.jsx'
import CreatePost, { createPostAction } from './components/CreatePost.jsx';
import PostLists, { postLoader } from './components/PostLists.jsx';

const router = createBrowserRouter([
  {
    path : '/', 
    element:<App />, 
    children:[
      {
        path : '/',
        element:<PostLists />,
        loader: postLoader
      },
      {
        path : '/create-post',
        element:<CreatePost />,
        action : createPostAction
      }
    ]
  },
  
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)