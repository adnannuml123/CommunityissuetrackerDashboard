import { Fragment, useEffect, useState } from 'react'
import { IESCO, WASA, Municipality, Other } from '../../assets/CustomIcons'
import Button from '../../theme/components/admin/Button'
import Modal from '../../theme/components/admin/modal/Modal'
import AddUser from '../../theme/models/user/AddUser'
import DeleteUser from '../../theme/models/user/DeleteUser'
import ActiveUser from '../../theme/models/user/ActiveUser'
import InactiveUser from '../../theme/models/user/InactiveUser'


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
                <span className={ `text-sm px-3 ${ user.status === 0 ? 'bg-yellow-400/20 text-yellow-400' : user.status === 1 && 'bg-green-500/20 text-green-500' } rounded-full` }>
                    {
                        user.status == 0 ? "Inactive" :
                        user.status == 1 && "Active"
                    }
                </span>
                <div className='flex items-center justify-end gap-3 self-end md:self-auto'>
                    <Button text={ user.status === 0 ? "Active" : user.status === 1 && "Inactive" } handler={ user.status === 0 ? handler.getActiveModalHandler : user.status === 1 && handler.getInactiveModalHandler } id={ user._id }/>
                    <Button text={ "Delete" } id={ user._id } handler={ handler.getDeleteModalHandler } />
                </div>
            </div>
        </div>
    )
}

const Users = () => {

    const [ role, setRole ] = useState(0)

    const [ users, setUsers ] = useState([
        { 
            _id: "8dshr3hff94tmaofd",
            name: "John Rick 1",
            email: "johnrick1@gmail.com",
            phone: "+9234567890",
            address: "House# 10, Street 2, Locality ABC, City ABC",
            status: 1,
            role: 1
        },
        { 
            _id: "7w953mf0epffeafdsgasf",
            name: "John Rick 2",
            email: "johnrick2@gmail.com",
            phone: "+9234567890",
            address: "House# 10, Street 2, Locality ABC, City ABC",
            status: 0,
            role: 2
        },
        { 
            _id: "523n62o602mfsfsagf",
            name: "John Rick 3",
            email: "johnrick3@gmail.com",
            phone: "+9234567890",
            address: "House# 10, Street 2, Locality ABC, City ABC",
            status: 1,
            role: 2
        },
        { 
            _id: "16ijtwe0fse9f0dsfsa",
            name: "John Rick 4",
            email: "johnrick4@gmail.com",
            phone: "+9234567890",
            address: "House# 10, Street 2, Locality ABC, City ABC",
            status: 0,
            role: 3
        },
    ])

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
    
    const getAddModalHandler = () => {
        setChildren(<AddUser cancelHandler={ cancelHandler } />)
    }

    const getActiveModalHandler = (e) => {
        const { id } = e.target
        setChildren(<ActiveUser id={ id } cancelHandler={ cancelHandler } />)
    }
    
    const getInactiveModalHandler = (e) => {
        const { id } = e.target
        setChildren(<InactiveUser id={ id } cancelHandler={ cancelHandler } />)
    }

    const getDeleteModalHandler = (e) => {
        const { id } = e.target
        setChildren(<DeleteUser id={ id } cancelHandler={ cancelHandler } />)
    }

    const cancelHandler = (e) => {
        if (e) e.preventDefault()
        setChildren(null)
    }

    return (    
        <Fragment>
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
                            <UserItem user={ user } handler={{ getActiveModalHandler, getInactiveModalHandler, getDeleteModalHandler }} key={ index } />
                        ))
                    }
                </div>
            </section>
        </Fragment>
    )
}

export default Users