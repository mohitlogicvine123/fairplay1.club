import { createContext, useState } from "react";

export const HighlightContext = createContext(null);

const HighlightContextProvider = ({children}) => {
  const [activeTab, setActiveTab] = useState(null)
  return (
    <HighlightContext.Provider value={{activeTab, setActiveTab}}>
      {children}
    </HighlightContext.Provider>
  )
}

export default HighlightContextProvider