import { Fragment, useEffect, useState } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import FormField from '../../components/admin/FormField'
import Button from '../../components/admin/Button'

const AssignTeam = ({ id, cancelHandler }) => {

    const initValues = { description: "" }
    const [ formValues, setFormValues ] = useState({ ...initValues })
    const [ formErrors, setFormErrors ] = useState({})
    const [ isSubmit, setIsSubmit ] = useState(false)

    const inputHandler = (e) => {
        const { name, value } = e.target
        setFormValues({ ...formValues, [name]: value })
    }

    const submissionHandler = (e) => {
        e.preventDefault()
        setIsSubmit(true)
        setFormErrors(validate(formValues))
    }

    const validate = (values) => {
        const errors = {}

        if (!values.description) errors.description = "Description is required"
        else if (values.description.length <= 10) errors.description = "Description cannot be shorter than 10 characters"

        return errors
    }

    const assignTeam = async () => {
        console.log("Call Assign Team API", id)
        setIsSubmit(false)
    }

    useEffect(() => {
        if (Object.keys(formErrors).length == 0 && isSubmit) assignTeam()
    }, [ formErrors ])

    return (
        <Fragment>
            <ModalHeader title={ "Assign Team" } />
            <div className='flex flex-col items-center justify-start h-full w-full px-7 py-5'>
                <FormField label={ "Status Description" } name={ "description" } id={ "description" } fieldType={ "textarea" } value={ formValues.description } error={ formErrors.description } handler={ inputHandler } />
                <div className='flex items-end justify-end mt-4 gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ submissionHandler } />
                </div>
            </div>
        </Fragment>
    )
}

export default AssignTeam