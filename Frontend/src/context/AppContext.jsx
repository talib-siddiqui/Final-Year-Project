import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { dummyChats, dummyUserData } from "../assets/assets";


import { AppContext } from "./AppContext";

export const AppContextProvider = ({ children }) => {

    const navigate = useNavigate()
    const [user, setUser] = useState(null);
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    const fetchUser = useCallback(async () => {
        setTimeout(() => {
            setUser(dummyUserData)
            // Login test
        }, 10)
    }, [])

    const fetchUserChats = useCallback(async () => {
        setTimeout(() => {
            setChats(dummyChats)
            setSelectedChat(dummyChats[0])
        }, 10)
    }, [])

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('theme', theme)
    }, [theme])

    useEffect(() => {
        if (user) {
            fetchUserChats()
        }
        else {
            setTimeout(() => {
                setChats([])
                setSelectedChat(null)
            }, 0)
        }
    }, [user, fetchUserChats])

    useEffect(() => {
        fetchUser()
    }, [fetchUser])

    const value = {
        navigate,
        user,
        setUser,
        chats,
        setChats,
        fetchUser,
        selectedChat,
        setSelectedChat,
        theme,
        setTheme,
    }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}


