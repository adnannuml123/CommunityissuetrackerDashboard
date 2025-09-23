import { useContext, useEffect, useState } from 'react'
import UserContext from '../../context/user/UserContext'
import { Navigate } from 'react-router-dom'

const AdminProtectedRoute = ({ children }) => {
    const [ isLoading, setIsLoading ] = useState(true)
    const { user, setUser } = useContext(UserContext)

    const getUser = async () => {
        // try {
        //     const resp = await axiosInstance.get('/api/auth/getUser')
        //     setUser(resp.data)        
        // } catch (err) {        
        //     setUser(null)
        // } finally {
        //     setIsLoading(false)
        // }
        setIsLoading(false)
    }

    useEffect(() => {
        getUser()
    }, [])

    if ( isLoading ) return null
    
    if ( !user ) return <Navigate to={ "/auth" } />
    
    if ( user && user.role == 2 ) return <Navigate to={ "/auth/dashboard" } />
    if ( user && user.role == 3 ) return <Navigate to={ "/auth" } />

    return children
}

export default AdminProtectedRoute