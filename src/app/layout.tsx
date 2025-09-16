import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Infrastructure Skills Radar | UK Government',
  description: 'AI-powered forecasting of infrastructure skills demand and workforce gaps across the UK',
  keywords: 'infrastructure, skills, AI, workforce, forecasting, UK government',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-gov-grey-1">
        <header className="bg-gov-black text-white">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-gov-yellow rounded"></div>
                <div>
                  <h1 className="text-xl font-bold">Infrastructure Skills Radar</h1>
                  <p className="text-sm text-gray-300">HM Government • 10 Downing Street</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm">AI-Powered Workforce Planning</p>
                <p className="text-xs text-gray-400">10DS Hackathon 2025</p>
              </div>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 py-6">
          {children}
        </main>
        <footer className="bg-gov-grey-2 text-white mt-12">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="text-center text-sm">
              <p>&copy; 2025 HM Government. Built for the 10 Downing Street Hackathon.</p>
              <p className="mt-1 text-gray-400">
                Powered by AI/ML • Data from ONS, Infrastructure Pipeline, and Economic Forecasts
              </p>
            </div>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}