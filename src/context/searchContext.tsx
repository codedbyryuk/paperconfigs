"use client"
import { useState,createContext,useContext } from "react";



const SearchContext = createContext<{
    searchQuery:string;
    setSearchQuery:(value:string) => void;
  } | null>(null);


export function SearchProvider({children}:{children: React.ReactNode}){
    const [searchQuery,setSearchQuery]  =useState("");

    return(
        <SearchContext.Provider value={{searchQuery,setSearchQuery}}>
            {children}
        </SearchContext.Provider>
    )
}

export function useSearch(){
    const context = useContext(SearchContext);

    if(!context){
        throw new Error("useSearch must be used within SearchProvider");
    }

    return context;
}