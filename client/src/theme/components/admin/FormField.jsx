
const FormField = ({ label, fieldType, type, name, id, value, error, options, handler }) => {
    return (
        <div tabIndex={ "0" } className='w-full relative group border-2 border-zinc-300 p-3 rounded-lg duration-300 flex flex-col items-start justify-center focus-within:border-primary-500'>
            <label htmlFor={ name } className='-translate-y-6 translate-x-0.5 -mb-5 text-sm font-medium text-zinc-500 bg-white px-[5px] duration-300 group-focus-within:text-primary-500' >{ label }</label>
            {
                fieldType == 'input' ?
                <input type={ type } name={ name } id={ id } value={ value } onChange={ handler } className='w-full outline-none border-none text-zinc-700 text-[0.95rem] py-[3px] font-medium' /> :
                fieldType == 'dropdown' ? 
                <select name={ name } id={ id } value={ value } defaultValue={0} onChange={ handler } className='w-full outline-none border-none text-zinc-700 text-[0.95rem] py-[3px] font-medium' >
                    <option value="0" disabled >Select { label }</option>
                    {
                        options.map(( opt, index ) => (
                            <option value={ opt._id } key={ index } >{ opt.name }</option>
                        )) 
                    }
                </select> :
                fieldType == 'textarea' &&
                <textarea name={ name } id={ id } value={ value } onChange={ handler } cols="30" rows="4" className='w-full outline-none border-none text-zinc-700 text-[0.95rem] py-[3px] font-medium resize-none'></textarea>
            }
            { error && <span className='text-[0.75rem] text-red-600 font-medium'>{ error }</span> }
        </div>
    )
}

export default FormField