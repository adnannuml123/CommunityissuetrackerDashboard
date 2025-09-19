import { Link } from "react-router-dom"

const SecondaryButton = ({ text, redirect }) => {
    return (
        <Link
            to={ redirect }
            className="border-white border-1 rounded-full py-2.5 px-5 text-md hover:bg-white hover:text-primary-700  font-semibold duration-300"
        >
            { text }
        </Link>
    )
}

export default SecondaryButton