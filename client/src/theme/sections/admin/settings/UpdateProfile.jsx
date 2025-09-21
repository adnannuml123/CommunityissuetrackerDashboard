import React, { useState } from 'react'
import FormField from '../../../components/admin/FormField'
import Button from '../../../components/admin/Button'

const UpdateProfile = () => {

    const [ user, setUser ] = useState({
        name: "John Rick",
        email: "johnrick1@gmail.com",
        phone: "+92123456890",
        address: "House# 10, Street# 2, Locality ABC, City ABC",
        password: ""
    })

    const [ formValues, setFormValues ] = useState({...user})

    const inputHandler = (e) => {
        const { name, value } = e.target
        setFormValues({ ...formValues, [name]: value })
    }
    
    return (
        <div className='flex flex-col w-full items-start justify-between bg-white rounded-[30px] p-9'>
            <h4 className='text-xl text-primary-500 mb-2 font-medium'>Update Profile</h4>
            <form action="" className='w-full mt-2'>
                <div className='flex flex-col sm:flex-row items-center justify-between gap-5 my-5'>
                    <FormField label={ "Full Name" } name={ "name" } id={ "name" } type={ "text" } fieldType={ "input" } value={ formValues.name } handler={ inputHandler } />
                    <FormField label={ "Phone No" } name={ "phone" } id={ "phone" } type={ "tel" } fieldType={ "input" } value={ formValues.phone } handler={ inputHandler } />
                </div>
                <div className='flex flex-col sm:flex-row items-center justify-between gap-5 my-5'>
                    <FormField label={ "Email Address" } name={ "email" } id={ "email" } type={ "email" } fieldType={ "input" } value={ formValues.email } handler={ inputHandler } />
                    <FormField label={ "Password" } name={ "password" } id={ "password" } type={ "password" } fieldType={ "input" } value={ formValues.password } handler={ inputHandler } />
                </div>        
                <FormField label={ "Address" } name={ "address" } id={ "address" } fieldType={ "textarea" } value={ formValues.address } handler={ inputHandler } />
                <div className='flex items-end justify-end mt-4'>
                    <Button text={ "Update Profile" } />
                </div>
            </form>
        </div>
    )
}

export default UpdateProfile