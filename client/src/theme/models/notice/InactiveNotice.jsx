import { Fragment, useEffect, useState } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import Button from '../../components/admin/Button'

const InactiveNotice = ({ id, cancelHandler }) => {

    const inactiveNotice = async () => {
        console.log("Call Inactive Notice API", id)
    }

    return (
        <Fragment>
            <ModalHeader title={ "Inactive Notice" } />
            <div className='flex flex-col items-center justify-start h-full w-full px-7 py-5'>
                <p className='text-lg text-secondary-400 text-center'>Are you sure to mark notice as inactive?</p>
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ inactiveNotice } />
                </div>
            </div>
        </Fragment>
    )
}

export default InactiveNotice