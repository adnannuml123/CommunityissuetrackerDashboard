import { Fragment, useEffect, useState } from 'react'
import { IESCO, WASA, Municipality, Other } from '../../assets/CustomIcons'
import Button from '../../theme/components/admin/Button'
import Modal from '../../theme/components/admin/modal/Modal'
import AddUser from '../../theme/models/user/AddUser'
import BanUser from '../../theme/models/user/BanUser'
import ActiveUser from '../../theme/models/user/ActiveUser'
import InactiveUser from '../../theme/models/user/InactiveUser'
import axiosInstance from '../../utils/axiosInstance'
import Alert from '../../theme/components/Alert'
import DashLoader from '../../theme/components/admin/DashLoader'


const NavItem = ({ index, text, handler, currentRole }) => {

    return (
        <li
            className={ `text-lg md:text-xl whitespace-nowrap border-b-3 ${ index === currentRole ? 'text-primary-500 border-primary-500' : 'text-secondary-400 border-transparent' } hover:text-primary-500/70 pb-2 px-2 font-medium cursor-pointer duration-300` } 
            onClick={ handler }
        >
            { text }
        </li>
    )
}

const UserItem = ({ user, handler }) => {
    
    return (
        <div className='w-full flex flex-col md:flex-row gap-3 items-center justify-between bg-linear-to-r from-transparent to-transparent hover:from-secondary-200 hover:to-secondary-300 p-5 rounded-2xl duration-300'>
            <div className='flex flex-col 2xl:flex-row items-center justify-between gap-8'>
                <span className='flex items-center justify-center h-[45px] w-[45px] rounded-full overflow-hidden'>
                    <img src={ "https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg" } alt="user-profile-picture" className='h-full w-full object-cover' />
                </span>
                <div>
                    <h4 className='text-lg text-primary-500 font-medium text-center md:text-left'>{ user.name }</h4>
                    <p className='text-md text-secondary-400 text-center md:text-left'>{ user.email }</p>
                </div>
            </div>
            <h4 className='text-md text-primary-500 font-medium'>{ user.phone }</h4>
            <p className='text-sm text-secondary-400'>{ user.address }</p>
            <div className='flex flex-col md:flex-row items-center justify-end gap-5'>
                <span className={ `text-sm px-3 ${ user.status === 0 ? 'bg-yellow-400/20 text-yellow-400' : user.status === 1 ? 'bg-green-500/20 text-green-500' : user.status === 2 && 'bg-zinc-500/20 text-zinc-500' } rounded-full` }>
                    {
                        user.status == 0 ? "Inactive" :
                        user.status == 1 ? "Active" :
                        user.status == 2 && "Banned"
                    }
                </span>
                <div className='flex items-center justify-end gap-3 self-end md:self-auto'>
                    <Button text={ user.status === 0 || user.status === 2 ? "Active" : user.status === 1 && "Inactive" } handler={ user.status === 0 || user.status === 2 ? handler.getActiveModalHandler : user.status === 1 && handler.getInactiveModalHandler } id={ user._id }/>
                    <Button text={ "Ban" } id={ user._id } handler={ handler.getBanModalHandler } />
                </div>
            </div>
        </div>
    )
}

const Users = () => {

    const [ role, setRole ] = useState(0)
    const [ isLoading, setIsLoading ] = useState(true)

    const [ users, setUsers ] = useState([])

    const [ displayUsers, setDisplayUsers ] = useState(users)

    useEffect(() => {
        setDisplayUsers(
            users.filter((u) => {
                if (role === 2) return u.role === 2
                if (role === 3) return u.role === 3
                return true
            })
        )
    }, [role])

    const [ children, setChildren ] = useState(null)
    const [ response, setResponse ] = useState({})
        
    const getAddModalHandler = () => {
        setChildren(<AddUser setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const getActiveModalHandler = (e) => {
        const { id } = e.target
        setChildren(<ActiveUser id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }
    
    const getInactiveModalHandler = (e) => {
        const { id } = e.target
        setChildren(<InactiveUser id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const getBanModalHandler = (e) => {
        const { id } = e.target
        setChildren(<BanUser id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const cancelHandler = (e) => {
        if (e) e.preventDefault()
        setChildren(null)
    }

    
    const getAllUsers = async () => {
        try {
            const resp = await axiosInstance.get("/api/auth/getAll")
            setUsers(resp.data)
            setDisplayUsers(resp.data)

        } catch (err) {
            if (err.response?.status == 400) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 401) setResponse({ error: err.response?.statusText })
            else if (err.response?.status == 500) setResponse({ error: err.response?.statusText })
            else setResponse({ error: err.response?.statusText })
        } finally {
            setIsLoading(false)
            setTimeout(() => {
                setResponse({})
            }, 3000)
        }
    }

    useEffect(() => {
        getAllUsers()
    }, [ response.message ])

    return (    
        isLoading ? <DashLoader /> :
        <Fragment>
            <Alert response={ response } />
            <Modal children={ children } />
            <section className='w-full'>
                <nav className='w-full flex flex-col-reverse sm:flex-row items-center justify-between gap-4'>
                    <ul className='flex items-center justify-start gap-2 overflow-scroll self-start sm:self-center'>
                        <NavItem index={0} text={ "All Users" } handler={ () => setRole(0) } currentRole={ role } />
                        <NavItem index={2} text={ "Admins" } handler={ () => setRole(2) } currentRole={ role } />
                        <NavItem index={3} text={ "Reporters" } handler={ () => setRole(3) } currentRole={ role } />
                    </ul>
                    <div className='self-end sm:self-center'>
                        <Button text={ "Add Admin" } handler={ getAddModalHandler } />
                    </div>
                </nav>
                <div className='w-full flex flex-col items-start justify-start gap-5 mt-5'>
                    {
                        displayUsers.map(( user, index ) => (
                            <UserItem user={ user } handler={{ getActiveModalHandler, getInactiveModalHandler, getBanModalHandler }} key={ index } />
                        ))
                    }
                </div>
            </section>
        </Fragment>
    )
}

export default Users