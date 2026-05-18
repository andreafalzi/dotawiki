import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import './App.scss';

import Layout from './routes/layout/layout.component';
import { BuildProvider } from './context/build.context';
import { ItemsProvider } from './context/items.context';
import { HeroesProvider } from './context/heroes.context';
import { AbilitiesProvider } from './context/abilities.context';

const Home = lazy(() => import('./routes/home/home.component').then((module) => ({ default: module.Home })));
const Heroes = lazy(() => import('./routes/heroes/heroes.component').then((module) => ({ default: module.Heroes })));
const Abilities = lazy(() => import('./routes/abilities/abilities.component').then((module) => ({ default: module.Abilities })));
const Items = lazy(() => import('./routes/items/items.component').then((module) => ({ default: module.Items })));
const Builds = lazy(() => import('./routes/builds/builds.component').then((module) => ({ default: module.Builds })));
const Build = lazy(() => import('./routes/build/build.component').then((module) => ({ default: module.Build })));
const NewBuild = lazy(() => import('./routes/newBuild/newBuild.component').then((module) => ({ default: module.NewBuild })));
const NoResult = lazy(() => import('./routes/noResult/noResult.component'));

function App() {
  const url = 'https://cdn.cloudflare.steamstatic.com/';

  return (
    <BuildProvider>
      <HeroesProvider>
        <ItemsProvider>
          <AbilitiesProvider>
            <Suspense fallback={null}>
              <Routes>
                <Route path='/' element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path='heroes' element={<Heroes url={url} />} />
                  <Route path='abilities' element={<Abilities url={url} />} />
                  <Route path='items' element={<Items url={url} />} />
                  <Route path='builds' element={<Builds url={url} />} />
                  <Route path='builds/:id' element={<Build />} />
                  <Route path='builds/new' element={<NewBuild />} />
                </Route>
                <Route path='*' element={<NoResult />} />
              </Routes>
            </Suspense>
          </AbilitiesProvider>
        </ItemsProvider>
      </HeroesProvider>
    </BuildProvider>
  );
}

export default App;
