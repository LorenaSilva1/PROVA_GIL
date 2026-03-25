import { createContext, useState } from "react";

export const AgeContext = createContext(); // <--- TEM QUE TER ESSE EXPORT

export function AgeProvider({ children }) {
  const [age, setAge] = useState(26); 
  return (
    <AgeContext.Provider value={{ age, setAge }}>
      {children}
    </AgeContext.Provider>
  );
}