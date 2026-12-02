const { createContext } = require("react");
//set out blank store
const MyStore = createContext();

//make a provider of our store who handel data and serves to the customers

   export const ContextProvider = ({children}) => {
    return <MyStore.Provider>
        {children}
    </MyStore.Provider>
};