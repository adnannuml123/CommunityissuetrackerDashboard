import { Fragment, useEffect, useState } from 'react'
import { IESCO, WASA, Municipality, Other } from '../../assets/CustomIcons'
import Button from '../../theme/components/admin/Button'
import { getLastStatus } from '../../utils/helper'
import Modal from '../../theme/components/admin/modal/Modal'
import AssignTeam from '../../theme/models/report/AssignTeam'
import ForwardReport from '../../theme/models/report/ForwardReport'
import CompleteReport from '../../theme/models/report/CompleteReport'
import AddNotice from '../../theme/models/notice/AddNotice'
import ActiveNotice from '../../theme/models/notice/ActiveNotice'
import InactiveNotice from '../../theme/models/notice/InactiveNotice'
import UpdateNotice from '../../theme/models/notice/UpdateNotice'
import axiosInstance from '../../utils/axiosInstance'
import DashLoader from '../../theme/components/admin/DashLoader'
import Alert from '../../theme/components/Alert'

const NavItem = ({ index, text, handler, currentItem }) => {

    return (
        <li
            className={ `text-lg md:text-xl whitespace-nowrap border-b-3 ${ index === currentItem ? 'text-primary-500 border-primary-500' : 'text-secondary-400 border-transparent' } hover:text-primary-500/70 pb-2 px-2 font-medium cursor-pointer duration-300` } 
            onClick={ handler }
        >
            { text }
        </li>
    )
}

const NoticeItem = ({ notice, handler }) => {
    
    return (
        <div className='w-full flex flex-col md:flex-row gap-3 items-center justify-between bg-linear-to-r from-transparent to-transparent hover:from-secondary-200 hover:to-secondary-300 p-5 rounded-2xl duration-300'>
            <div className=''>
                <h4 className='text-lg text-primary-500 font-medium'>{ notice.title }</h4>
                <p className='text-md text-secondary-400'>{ notice.description }</p>
            </div>
            <div className='flex items-center justify-end gap-5'>
                <span 
                    className={ `text-sm px-3 ${ notice.isActive ? 'bg-green-500/15 text-green-500' : 'bg-yellow-400/20 text-yellow-400' } rounded-full` }
                >
                    { notice.isActive ? 'Active' : 'Inactive' }
                </span>
                <div className='flex items-center justify-end self-end md:self-auto gap-3'>
                    {
                        notice.isActive ? 
                        <Button text={ "Inactive" } id={ notice._id } handler={ handler.getInactiveModalHandler } /> :
                        <Button text={ "Active" } id={ notice._id } handler={ handler.getActiveModalHandler } />
                    }
                    <Button text={ "Update" } id={ notice._id } handler={ handler.getUpdateModalHandler } />
                </div>
            </div>
        </div>
    )
}

const Notices = () => {

    const [ item, setItem ] = useState(0)
    const [ isLoading, setIsLoading ] = useState(true)

    const [ notices, setNotices ] = useState([])

    const [ children, setChildren ] = useState(null)
    const [ response, setResponse ] = useState({})
    
    const getAddModalHandler = (e) => {
        const { id } = e.target
        setChildren(<AddNotice id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }
    
    const getActiveModalHandler = (e) => {
        const { id } = e.target
        setChildren(<ActiveNotice id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const getInactiveModalHandler = (e) => {
        const { id } = e.target
        setChildren(<InactiveNotice id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }
    
    const getUpdateModalHandler = (e) => {
        const { id } = e.target
        setChildren(<UpdateNotice id={ id } setResponse={ setResponse } cancelHandler={ cancelHandler } />)
    }

    const cancelHandler = (e) => {
        if (e) e.preventDefault()
        setChildren(null)
    }
    
    const getAllNotices = async () => {
        try {
            const resp = await axiosInstance.get("/api/notice/getAll")
            setNotices(resp.data)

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
        getAllNotices()
    }, [ response.message ])

    return (    
        isLoading ? <DashLoader /> :
        <Fragment>
            <Alert response={ response } />
            <Modal children={ children } />
            <section className='w-full'>
                <nav className='w-full flex flex-col-reverse sm:flex-row items-center justify-between gap-4'>
                    <ul className='flex items-center justify-start gap-2 overflow-scroll'>
                        <NavItem index={0} text={ "All Notices" } handler={ () => setItem(0) } currentItem={ item } />
                    </ul>
                    <div className='self-end sm:self-center'>
                        <Button text={ "Add Notice" } handler={ getAddModalHandler } />
                    </div>
                </nav>
                <div className='w-full flex flex-col items-start justify-start gap-5 mt-5'>
                    {
                        notices.map(( notice, index ) => (
                            <NoticeItem notice={ notice } handler={{ getActiveModalHandler, getInactiveModalHandler, getUpdateModalHandler }} key={ index } />
                        ))
                    }
                </div>
            </section>
        </Fragment>
    )
}

export default Notices