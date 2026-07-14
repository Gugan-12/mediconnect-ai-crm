import { createContext, useContext, useState } from "react";

const InteractionContext = createContext();

export const InteractionProvider = ({ children }) => {

  const [interaction, setInteraction] = useState({
    hcpName: "",
    interactionType: "",
    hospital: "",
    specialization: "",
    date: "",
    time: "",
    attendees: "",
    topics: "",
    materials: [],
    samples: "",
    sentiment: "",
    outcome: "",
    followUp: "",
    summary: ""
  });

  return (
    <InteractionContext.Provider
      value={{
        interaction,
        setInteraction
      }}
    >
      {children}
    </InteractionContext.Provider>
  );
};

export const useInteraction = () => useContext(InteractionContext);