import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import AppDataProvider from './ui/AppDataProvider';
import CardFormPage from './ui/CardFormPage';
import DeckPage from './ui/DeckPage';
import DecksPage from './ui/DecksPage';
import HomePage from './ui/HomePage';
import Layout from './ui/Layout';
import LearnPage from './ui/LearnPage';
import LegacyRouteRedirect from './ui/LegacyRouteRedirect';
import ListPage from './ui/ListPage';
import MatchPage from './ui/MatchPage';
import ProgressProvider from './ui/ProgressProvider';
import QuizPage from './ui/QuizPage';
import ReviewPage from './ui/ReviewPage';
import StatsPage from './ui/StatsPage';
import StudyLogProvider from './ui/StudyLogProvider';
import StudyPage from './ui/StudyPage';
import UnsavedChangesProvider from './ui/UnsavedChangesProvider';

// Analytics is the largest page and is not needed to study, so it has its own
// bundle, fetched when the page is first opened. If it cannot be loaded, the
// page says so instead of breaking the app.
const AnalyticsPage = lazy(() =>
  import('./ui/analytics/AnalyticsPage').catch(() => ({ default: PageNeedsConnection })),
);

function PageNeedsConnection() {
  return (
    <p className="text-gray-700" role="alert">
      This page could not be loaded. Check your connection, then reload. Your cards are safe and
      studying works offline.
    </p>
  );
}

interface AppProps {
  /** Defaults to the browser's localStorage. Tests pass an in-memory fake. */
  storage?: Storage | null;
}

export default function App({ storage }: AppProps = {}) {
  return (
    <AppDataProvider storage={storage}>
      <ProgressProvider storage={storage}>
        <StudyLogProvider storage={storage}>
          <UnsavedChangesProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="list" element={<ListPage />} />
                <Route path="decks" element={<DecksPage />} />
                <Route path="decks/:deckId" element={<DeckPage />} />
                <Route path="review" element={<ReviewPage />} />
                <Route path="stats" element={<StatsPage />} />
                <Route
                  path="analytics"
                  element={
                    <Suspense
                      fallback={
                        <p className="text-gray-600" role="status">
                          Loading analytics…
                        </p>
                      }
                    >
                      <AnalyticsPage />
                    </Suspense>
                  }
                />
                <Route path="study" element={<StudyPage />} />
                <Route path="quiz" element={<QuizPage />} />
                <Route path="learn" element={<LearnPage />} />
                <Route path="match" element={<MatchPage />} />
                <Route path="add" element={<CardFormPage mode="add" />} />
                <Route path="edit/:cardId" element={<CardFormPage mode="edit" />} />
                <Route path="*" element={<LegacyRouteRedirect />} />
              </Route>
            </Routes>
          </UnsavedChangesProvider>
        </StudyLogProvider>
      </ProgressProvider>
    </AppDataProvider>
  );
}
