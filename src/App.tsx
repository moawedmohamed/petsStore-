import { useState, lazy, Suspense } from 'react';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import ReactDOM from 'react-dom/client';
// eslint-disable-next-line import/named
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import ErrorBoundaries from './components/ErrorBoundaries';
import AdoptedPetContext from './context/AdoptedPetContext';
import Loader from './components/Loader';
import { Pet } from './types';
import { Provider } from 'react-redux';
import { store } from './app/store';
// App Component
const Details = lazy(() => import('./pages/Details'));
const SearchParams = lazy(() => import('./pages/SearchParams'));
const NotFound = lazy(() => import('./pages/NotFound'));
const App = () => {
  const adoptedPet = useState<Pet | null>(null);
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: Infinity,
        gcTime: Infinity,
      },
    },
  });

  return (
    <BrowserRouter>
      <Provider store={store}>
        <AdoptedPetContext.Provider value={adoptedPet}>
          <QueryClientProvider client={queryClient}>
            <ErrorBoundaries>
              <Suspense
                fallback={
                  <div className="loader-container">
                    <Loader />
                  </div>
                }
              >
                <header>
                  <Link to={'/'}>Adopt Me!</Link>
                </header>
                <Routes>
                  <Route path="/details/:id" element={<Details />} />
                  <Route path="/" element={<SearchParams />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </ErrorBoundaries>
            <ReactQueryDevtools />
          </QueryClientProvider>
        </AdoptedPetContext.Provider>
      </Provider>
    </BrowserRouter>
  );
};
// Get Root Element
const container = document.getElementById('root');
// Create a root.
const root = ReactDOM.createRoot(container as HTMLDivElement);
// Initial render
root.render(<App />);
