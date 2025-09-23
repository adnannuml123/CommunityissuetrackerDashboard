import { Fragment, useEffect, useState } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import Button from '../../components/admin/Button'

const InactiveNotice = ({ id, cancelHandler }) => {

    const activeNotice = async () => {
        console.log("Call Active Notice API", id)
    }

    return (
        <Fragment>
            <ModalHeader title={ "Active Notice" } />
            <div className='flex flex-col items-center justify-start h-full w-full px-7 py-5'>
                <p className='text-lg text-secondary-400 text-center'>Are you sure to mark notice as active?</p>
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ activeNotice } />
                </div>
            </div>
        </Fragment>
    )
}

export default InactiveNotice