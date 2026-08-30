import React from 'react'
import { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem("passwords");
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }
    }, [])

    const copyText = (text) => {
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });

        navigator.clipboard.writeText(text)
    }

    const showPassword = () => {
        passwordRef.current.type = "text"
        console.log(ref.current.src)

        if (ref.current.src.includes("icons/eyecross.png")) {
            ref.current.src = "icons/eye.png"
            passwordRef.current.type = "password"
        }
        else {
            passwordRef.current.type = "text"
            ref.current.src = "icons/eyecross.png"
        }
    }

    const savePassword = () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            localStorage.setItem(
                "passwords",
                JSON.stringify([...passwordArray, { ...form, id: uuidv4() }])
            )

            console.log([...passwordArray, form])

            setform({ site: "", username: "", password: "" })

            toast('Password saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
        else {
            toast('Error: Password not saved!');
        }
    }

    const deletePassword = (id) => {
        console.log("Deleting password with id ", id)

        let c = confirm("Do you really want to delete this password?")

        if (c) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))

            localStorage.setItem(
                "passwords",
                JSON.stringify(passwordArray.filter(item => item.id !== id))
            )

            toast('Password Deleted!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
            });
        }
    }

    const editPassword = (id) => {
        console.log("Editing password with id ", id)

        setform(passwordArray.filter(i => i.id === id)[0])
        setPasswordArray(passwordArray.filter(item => item.id !== id))
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition="Bounce"
            />

            <div className="absolute inset-0 -z-10 h-full w-full bg-orange-50 bg-[linear-gradient(to_right,#f973160a_1px,transparent_1px),linear-gradient(to_bottom,#f973160a_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-orange-400 opacity-20 blur-[100px]"></div>
            </div>

            <div className="p-3 md:mycontainer min-h-[88.2vh]">

                <h1 className="text-3xl sm:text-4xl text font-bold text-center">
                    <span className="text-orange-600"> &lt;</span>

                    <span>Pass</span>
                    <span className="text-orange-600">Vault/&gt;</span>

                </h1>

                <p className="text-orange-900 text-base sm:text-lg text-center">
                    Your own Password Manager
                </p>

                {/* Input Form */}
                <div className="flex flex-col p-3 sm:p-4 text-black gap-5 sm:gap-8 items-center">

                    <input
                        value={form.site}
                        onChange={handleChange}
                        placeholder="Enter website URL"
                        className="rounded-full border border-orange-500 w-full p-4 py-2"
                        type="text"
                        name="site"
                        id="site"
                    />

                    <div className="flex flex-col md:flex-row w-full justify-between gap-5 md:gap-8">

                        <input
                            value={form.username}
                            onChange={handleChange}
                            placeholder="Enter Username"
                            className="rounded-full border border-orange-500 w-full p-4 py-2"
                            type="text"
                            name="username"
                            id="username"
                        />

                        {/* Password Input */}
                        <div className="relative w-full">
                            <input
                                ref={passwordRef}
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Enter Password"
                                className="rounded-full border border-orange-500 w-full p-4 py-2 pr-12"
                                type="password"
                                name="password"
                                id="password"
                            />

                            <span
                                className="absolute right-[5px] top-[5px] cursor-pointer"
                                onClick={showPassword}
                            >
                                <img
                                    ref={ref}
                                    className="p-1"
                                    width={26}
                                    src="icons/eye.png"
                                    alt="eye"
                                />
                            </span>
                        </div>

                    </div>

                    <button
                        onClick={savePassword}
                        className="flex justify-center items-center gap-2 bg-orange-400 hover:bg-orange-300 rounded-full px-8 py-2 w-fit border border-orange-900"
                    >
                        <lord-icon
                            src="https://cdn.lordicon.com/jgnvfzqg.json"
                            trigger="hover"
                        >
                        </lord-icon>

                        Save
                    </button>

                </div>

                {/* Passwords */}
                <div className="passwords">

                    <h2 className="font-bold text-xl sm:text-2xl py-4">
                        Your Passwords
                    </h2>

                    {passwordArray.length === 0 &&
                        <div>No passwords to show</div>
                    }

                    {passwordArray.length !== 0 && (

                        // Horizontal scrolling only on smaller screens
                        <div className="w-full overflow-x-auto">

                            <table className="table-auto w-full min-w-[650px] rounded-md overflow-hidden mb-10">

                                <thead className="bg-orange-700 text-white">
                                    <tr>
                                        <th className="py-2 px-2">Site</th>
                                        <th className="py-2 px-2">Username</th>
                                        <th className="py-2 px-2">Password</th>
                                        <th className="py-2 px-2">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="bg-orange-100">

                                    {passwordArray.map((item, index) => {

                                        return (
                                            <tr key={index}>

                                                {/* Site */}
                                                <td className="py-2 px-2 border border-white text-center">
                                                    <div className="flex items-center justify-center gap-1">

                                                        <a
                                                            href={item.site}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="break-all"
                                                        >
                                                            {item.site}
                                                        </a>

                                                        <div
                                                            className="lordiconcopy size-7 cursor-pointer flex-shrink-0"
                                                            onClick={() => copyText(item.site)}
                                                        >
                                                            <lord-icon
                                                                style={{
                                                                    width: "25px",
                                                                    height: "25px",
                                                                    paddingTop: "3px",
                                                                    paddingLeft: "3px"
                                                                }}
                                                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                                                trigger="hover"
                                                            >
                                                            </lord-icon>
                                                        </div>

                                                    </div>
                                                </td>

                                                {/* Username */}
                                                <td className="py-2 px-2 border border-white text-center">
                                                    <div className="flex items-center justify-center gap-1">

                                                        <span className="break-all">
                                                            {item.username}
                                                        </span>

                                                        <div
                                                            className="lordiconcopy size-7 cursor-pointer flex-shrink-0"
                                                            onClick={() => copyText(item.username)}
                                                        >
                                                            <lord-icon
                                                                style={{
                                                                    width: "25px",
                                                                    height: "25px",
                                                                    paddingTop: "3px",
                                                                    paddingLeft: "3px"
                                                                }}
                                                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                                                trigger="hover"
                                                            >
                                                            </lord-icon>
                                                        </div>

                                                    </div>
                                                </td>

                                                {/* Password */}
                                                <td className="py-2 px-2 border border-white text-center">
                                                    <div className="flex items-center justify-center gap-1">

                                                        <span className="break-all">
                                                            {item.password}
                                                        </span>

                                                        <div
                                                            className="lordiconcopy size-7 cursor-pointer flex-shrink-0"
                                                            onClick={() => copyText(item.password)}
                                                        >
                                                            <lord-icon
                                                                style={{
                                                                    width: "25px",
                                                                    height: "25px",
                                                                    paddingTop: "3px",
                                                                    paddingLeft: "3px"
                                                                }}
                                                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                                                trigger="hover"
                                                            >
                                                            </lord-icon>
                                                        </div>

                                                    </div>
                                                </td>

                                                {/* Actions */}
                                                <td className="py-2 px-2 border border-white text-center">

                                                    <span
                                                        className="cursor-pointer mx-1"
                                                        onClick={() => editPassword(item.id)}
                                                    >
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/gwlusjdu.json"
                                                            trigger="hover"
                                                            style={{
                                                                width: "25px",
                                                                height: "25px"
                                                            }}
                                                        >
                                                        </lord-icon>
                                                    </span>

                                                    <span
                                                        className="cursor-pointer mx-1"
                                                        onClick={() => deletePassword(item.id)}
                                                    >
                                                        <lord-icon
                                                            src="https://cdn.lordicon.com/skkahier.json"
                                                            trigger="hover"
                                                            style={{
                                                                width: "25px",
                                                                height: "25px"
                                                            }}
                                                        >
                                                        </lord-icon>
                                                    </span>

                                                </td>

                                            </tr>
                                        )
                                    })}

                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

            </div>
        </>
    )
}

export default Manager