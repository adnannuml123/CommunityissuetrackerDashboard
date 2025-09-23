import { Fragment, useEffect, useState } from 'react'
import ModalHeader from '../../components/admin/modal/ModalHeader'
import FormField from '../../components/admin/FormField'
import Button from '../../components/admin/Button'

const UpdateNotice = ({ id, cancelHandler }) => {

    const initValues = { title: "", description: "" }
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

        if (!values.title) errors.title = "Name is required"
        else if (values.title.length < 5) errors.title = "Title cannot be shorter than 5 characters"
        if (!values.description) errors.description = "Description is required"
        else if (values.description.length < 10) errors.description = "Description cannot be shorter than 10 characters"

        return errors
    }

    const getNoticeById = async () => {
        console.log("Call Get by Id Notice API", id)
    }

    const updateNotice = async () => {
        console.log("Call Update by Id Notice API")
        setIsSubmit(false)
    }

    useEffect(() => {
        if (Object.keys(formErrors).length == 0 && isSubmit) updateNotice()
    }, [ formErrors ])

    useEffect(() => {
        getNoticeById()
    }, [])

    return (
        <Fragment>
            <ModalHeader title={ "Update Notice" } />
            <div className='flex flex-col items-start justify-start h-full w-full px-7 py-5 gap-5'>
                <FormField label={ "Title" } name={ "title" } id={ "title" } type={ "email" } fieldType={ "input" } value={ formValues.title } error={ formErrors.title } handler={ inputHandler } isRequired={ true } />
                <FormField label={ "Description" } name={ "description" } id={ "description" } fieldType={ "textarea" } value={ formValues.description } error={ formErrors.description } handler={ inputHandler } isRequired={ true } />
                <div className='flex items-end justify-end gap-3 self-end'>
                    <Button text={ "Cancel" } handler={ cancelHandler } />
                    <Button text={ "Confirm" } handler={ submissionHandler } />
                </div>
            </div>
        </Fragment>
    )
}

export default UpdateNotice