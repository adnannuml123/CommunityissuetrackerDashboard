import { Fragment } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import Button from '../../components/admin/Button'

const InactiveUser = ({ id, cancelHandler }) => {

    const inactiveHandler = async () => {
        console.log("Call Inactive User API", id)
    }

    return (
        <Fragment>
            <ModalHeader title={ "Inactive User" } />
            <div className='flex flex-col items-center justify-start h-full w-full px-7 py-5'>
                <p className='text-lg text-secondary-400 text-center'>Are you sure to mark user as inactive?</p>
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ inactiveHandler } />
                </div>
            </div>
        </Fragment>
    )
}

export default InactiveUser