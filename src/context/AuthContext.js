import { createContext } from 'react';

// Caixa onde o AuthProvider coloca os dados de login. Para ler, use o hook useAuth.
export const AuthContext = createContext(null);
