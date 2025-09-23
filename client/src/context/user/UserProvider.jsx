import React, { useEffect, useState } from 'react'
import UserContext from './UserContext'

const UserProvider = (props) => {

    const initValues = { name: "John Rick", email: "johnrick1@gmail.com", role: 1, status: 1 }
    const [ user, setUser ] = useState({ ...initValues })
    const [ isLoading, setIsLoading ] = useState(true) 

    useEffect(() => {
        const getUser = async () => {
            setUser({ ...initValues })
        }

        getUser()
    }, [])

    return (
        <UserContext.Provider value={{ user, setUser }}>
            { props.children }
        </UserContext.Provider>
    )
}

export default UserProvider