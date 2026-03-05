import {createContext, useState, ReactNode, Dispatch, SetStateAction, useContext} from 'react';

interface ThemeContextType {
  a: number;
  seta: Dispatch<SetStateAction<number>>;
}

const themeContext = createContext<ThemeContextType | null>(null);


interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({children}: ThemeProviderProps) => {
    const [a, seta] = useState(0);

    return (
        <themeContext.Provider value={{a: a, seta: seta}}>
            {children}
        </themeContext.Provider>
    );
};

export const useTheme = (): ThemeContextType => {
    const context = useContext(themeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

