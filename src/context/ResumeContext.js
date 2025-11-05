import { createContext, useContext, useState } from "react";
import { resumeInitialData } from "../data/resumeSchema"; 

const ResumeContext = createContext();
export const useResume = () => useContext(ResumeContext);

export const ResumeProvider = ({ children }) => {
  const [resume, setResume] = useState(resumeInitialData); 

  return (
    <ResumeContext.Provider value={{ resume, setResume }}>
      {children}
    </ResumeContext.Provider>
  );
};

export default ResumeContext;
