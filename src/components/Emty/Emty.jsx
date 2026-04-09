import { ShoppingCart } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Emty = ({ icon, text }) => {
    return (
        <div>
            <div>
                {icon}
            </div>
            <p>
                {text}
            </p>
            <Link to={'/'}>
                BACK
            </Link>
        </div>
    )
}

export default Emty