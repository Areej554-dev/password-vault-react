import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 text-white'>
            <div className="mycontainer flex justify-between items-center px-4 py-5 h-14">

                <div className="logo font-bold text-white text-2xl">
                    <span className='text-orange-600'> &lt;</span>
                    <span>Pass</span><span className='text-orange-600'>Vault/&gt;</span>
                </div>

                <button  onClick={() => window.open("https://github.com/Areej554-dev/password-vault-react.git", "_blank")} className='text-white bg-orange-700 my-5 mx-2 rounded-full flex  justify-between items-center ring-white ring-1'>
                    <img className='invert  w-10 p-1' src="/icons/github.svg" alt="github logo" />
                    <span className='font-bold px-2'>GitHub</span>
                </button>
            </div>
        </nav>
    )
}

export default Navbar
