import React, { Component, ReactNode, ErrorInfo } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LifeOSProvider, useLifeOS } from './context/LifeOSContext';
import { Layout } from './components/ui/Layout';

// Pages
import Auth from './pages/Auth';
import Onboarding from './pages/Onboarding';
import Today from './pages/Today';
import Goals from './pages/Goals';
import Habits from './pages/Habits';
import Journal from './pages/Journal';
import Coach from './pages/Coach';
import Subscription from './pages/Subscription';
import Focus from './pages/Focus';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

interface ErrorBoundaryProps {
  children?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

// Error Boundary
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState;
  public props: ErrorBoundaryProps;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.props = props;
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-red-500 p-6 text-center">
          <h1 className="text-2xl font-bold mb-4">Something went wrong.</h1>
          <div className="bg-gray-900 p-4 rounded-lg w-full max-w-md overflow-auto mb-6 text-left">
            <pre className="text-xs font-mono">{this.state.error?.message}</pre>
          </div>
          <div className="flex gap-4">
             <button 
                onClick={() => window.location.reload()} 
                className="px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition"
            >
                Reload App
            </button>
             <button 
                onClick={() => {localStorage.clear(); window.location.reload()}} 
                className="px-6 py-2 bg-red-900/50 text-white rounded-full hover:bg-red-900 transition"
            >
                Reset Data
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useLifeOS();
  
  if (!user.isAuthenticated) {
      return <Navigate to="/auth" replace />;
  }

  if (!user.isOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }
  return children;
};

const AuthGuard: React.FC<{ children: React.ReactElement }> = ({ children }) => {
    const { user } = useLifeOS();
    if (!user.isAuthenticated) {
        return <Navigate to="/auth" replace />;
    }
    return children;
}

const AppRoutes = () => {
    return (
        <Layout>
            <Routes>
                <Route path="/auth" element={<Auth />} />
                
                {/* Protected Routes */}
                <Route path="/onboarding" element={
                    <AuthGuard>
                        <Onboarding />
                    </AuthGuard>
                } />
                <Route path="/subscription" element={<ProtectedRoute><Subscription /></ProtectedRoute>} />
                <Route path="/today" element={<ProtectedRoute><Today /></ProtectedRoute>} />
                <Route path="/goals" element={<ProtectedRoute><Goals /></ProtectedRoute>} />
                <Route path="/focus" element={<ProtectedRoute><Focus /></ProtectedRoute>} />
                <Route path="/habits" element={<ProtectedRoute><Habits /></ProtectedRoute>} />
                <Route path="/journal" element={<ProtectedRoute><Journal /></ProtectedRoute>} />
                <Route path="/coach" element={<ProtectedRoute><Coach /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                
                {/* Default Redirect */}
                <Route path="*" element={<Navigate to="/today" replace />} />
            </Routes>
        </Layout>
    )
}

const App: React.FC = () => {
  return (
    <ErrorBoundary>
        <LifeOSProvider>
            <Router>
                <AppRoutes />
            </Router>
        </LifeOSProvider>
    </ErrorBoundary>
  );
};

export default App;