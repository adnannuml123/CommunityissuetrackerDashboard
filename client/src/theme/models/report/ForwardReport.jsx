import { Fragment, useEffect, useState } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import FormField from '../../components/admin/FormField'
import Button from '../../components/admin/Button'

const ForwardReport = ({ id, cancelHandler }) => {

    const forwardReport = async () => {
        console.log("Call Forward Report API", id)
    }

    return (
        <Fragment>
            <ModalHeader title={ "Forward Report" } />
            <div className='flex flex-col items-center justify-start h-full w-full px-7 py-5'>
                <p className='text-lg text-secondary-400 text-center'>Are you sure to forward report to the concerned department?</p>
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ forwardReport } />
                </div>
            </div>
        </Fragment>
    )
}

export default ForwardReport