import { Fragment } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import Button from '../../components/admin/Button'

const DeleteUser = ({ id, cancelHandler }) => {

    const deleteHandler = async () => {
        console.log("Call Delete User API", id)
    }

    return (
        <Fragment>
            <ModalHeader title={ "Delete User" } />
            <div className='flex flex-col items-center justify-start h-full w-full px-7 py-5'>
                <p className='text-lg text-secondary-400 text-center'>Are you sure to delete user?</p>
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ deleteHandler } />
                </div>
            </div>
        </Fragment>
    )
}

export default DeleteUser