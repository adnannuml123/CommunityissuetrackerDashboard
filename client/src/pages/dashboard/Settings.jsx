import React from 'react'
import ProfileCard from '../../theme/sections/admin/settings/ProfileCard'
import UpdateProfile from '../../theme/sections/admin/settings/UpdateProfile'

const Settings = () => {
    return (
        <section className='w-full flex flex-col md:flex-row items-start justify-between gap-5 md:gap-8'>
            <div className='w-1/2 md:w-full'>
                <ProfileCard />    
            </div>
            <div className='w-1/2 md:w-full'>
                <UpdateProfile />
            </div>
        </section>
    )
}

export default Settings