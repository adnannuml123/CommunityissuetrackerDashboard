import { Fragment, useEffect, useState } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import FormField from '../../components/admin/FormField'
import Button from '../../components/admin/Button'

const CompleteReport = ({ id, cancelHandler }) => {

    const completeReport = async () => {
        console.log("Call Complete Report API", id)
    }

    return (
        <Fragment>
            <ModalHeader title={ "Complete Report" } />
            <div className='flex flex-col items-center justify-start h-full w-full px-7 py-5'>
                <p className='text-lg text-secondary-400 text-center'>Are you sure to mark report/issue as completed?</p>
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ completeReport } />
                </div>
            </div>
        </Fragment>
    )
}

export default CompleteReport