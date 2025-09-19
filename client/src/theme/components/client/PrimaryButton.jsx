import { Link } from 'react-router-dom'

const PrimaryButton = ({ text, redirect }) => {
    return (
        <Link 
            to={ redirect }
            className=""
        >
            { text }
        </Link>
    )
}

export default PrimaryButton