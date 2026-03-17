"use client";

import { createContext, useContext, useState, useEffect } from "react";

const SearchContext = createContext(null);

export function SearchProvider({children}){
    const [searchInput, setSearchInput] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setSearchQuery(searchInput);
        }, 300);

        return () => window.clearTimeout(timer);
    }, [searchInput]);

    return (
        <SearchContext.Provider value={{ searchInput, searchQuery, setSearchInput}}>
            {children}
        </SearchContext.Provider>
    );
}

export function useSearch() {
    const context = useContext(SearchContext);

    if (!context){
        throw new Error("useSearch must be used inside SearchProvider")
    }

    return context;
}
