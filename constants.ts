import React, { createContext, useContext, useState, useEffect, useCallback, isValidElement, ReactNode } from 'react';

// --- Contexts ---
interface RouterContextType {
  path: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
  params: Record<string, string>;
}

const RouterContext = createContext<RouterContextType>({
  path: '/',
  navigate: () => {},
  params: {}
});

const OutletContext = createContext<ReactNode>(null);

// --- Hooks ---
export const useNavigate = () => {
  const { navigate } = useContext(RouterContext);
  return navigate;
};

// Changed to function declaration to avoid JSX parsing ambiguity with <T>
export function useParams<T extends Record<string, string> = any>() {
  const { params } = useContext(RouterContext);
  return params as T;
}

export const useLocation = () => {
  const { path } = useContext(RouterContext);
  return { pathname: path };
};

// --- Utils ---
const matchPath = (pattern: string, pathname: string) => {
  if (pattern === '*') return {};
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = pathname.split('/').filter(Boolean);
  
  if (patternParts.length !== pathParts.length) return null;
  
  const params: Record<string, string> = {};
  for (let i = 0; i < patternParts.length; i++) {
    const p = patternParts[i];
    if (p.startsWith(':')) {
      params[p.slice(1)] = pathParts[i];
    } else if (p !== pathParts[i]) {
      return null;
    }
  }
  return params;
};

// --- Components ---
export const BrowserRouter: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize with root path to ensure consistent behavior in blob/iframe environments
  const [path, setPath] = useState('/');

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    // In restricted environments (like blob URLs), manipulating history.state can cause SecurityErrors.
    // We use a memory-only routing approach here for maximum compatibility.
    setPath(to);
  }, []);

  return React.createElement(
    RouterContext.Provider,
    { value: { path, navigate, params: {} } },
    children
  );
};

export const Navigate: React.FC<{ to: string, replace?: boolean }> = ({ to, replace }) => {
  const { navigate } = useContext(RouterContext);
  useEffect(() => {
    navigate(to, { replace });
  }, [navigate, to, replace]);
  return null;
};

export const Outlet: React.FC = () => {
  const content = useContext(OutletContext);
  return React.createElement(React.Fragment, null, content);
};

export const Route: React.FC<any> = () => null;

export const Routes: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { path, navigate } = useContext(RouterContext);

  const flattenRoutes = (nodes: ReactNode): { path: string, element: ReactNode, wrapper?: ReactNode }[] => {
    const routes: any[] = [];
    
    React.Children.forEach(nodes, (node) => {
      if (!isValidElement(node)) return;
      
      const { path: routePath, element, children } = node.props as any;
      
      if (!routePath && children && element) {
        // Layout wrapper
        const childRoutes = flattenRoutes(children);
        childRoutes.forEach(r => {
          routes.push({
            ...r,
            wrapper: element
          });
        });
      } else if (routePath) {
        routes.push({ path: routePath, element });
      }
    });
    return routes;
  };

  const allRoutes = flattenRoutes(children);
  
  let match: any = null;
  let params = {};
  let selectedRoute = null;

  for (const route of allRoutes) {
    const m = matchPath(route.path, path);
    if (m) {
      match = m;
      params = m;
      selectedRoute = route;
      break;
    }
  }

  if (!selectedRoute) {
     selectedRoute = allRoutes.find(r => r.path === '*');
  }

  if (selectedRoute) {
     const inner = React.createElement(
        RouterContext.Provider,
        { value: { path, navigate, params } },
        selectedRoute.element
     );

     if (selectedRoute.wrapper) {
       return React.createElement(
         OutletContext.Provider,
         { value: inner },
         selectedRoute.wrapper
       );
     }
     return inner;
  }

  return null;
};