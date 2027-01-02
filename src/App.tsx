import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { HomePage } from '@/pages/HomePage';

export function App() {
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <Layout onOpenService={(slug) => setSelectedServiceSlug(slug)}>
        <ErrorBoundary>
          <HomePage
            externalServiceSlug={selectedServiceSlug}
            onClearExternalSlug={() => setSelectedServiceSlug(null)}
          />
        </ErrorBoundary>
      </Layout>
    </MotionConfig>
  );
}

export default App;
