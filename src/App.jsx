

import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './routingConfig';
// import Authcontextprovider from "./context/AuthContext";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Authcontextprovider from './context/AuthContext';

const queryClient = new QueryClient()



export default function App() {
  return (
    <QueryClientProvider client={queryClient}>

<Authcontextprovider  >

<RouterProvider router={router} />

</Authcontextprovider>

    </QueryClientProvider>


  );
}

