
import React, { useState } from 'react'

const Data = () => {
    const [data, setData] = useState({
        userName: "",
        userAge: "",
        userEmail: ""
    })

    const [input, setinput] = useState([])
    const [edit, setEdit] = useState(null)

    const handletext = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleclick = (e) => {
        e.preventDefault()
        const copy = { ...data }
        setinput((p) => [...p, copy])
        setData({ userName: "", userAge: "", userEmail: "" })
        alert("Data added successfully")
    }

    const handleEdit = (e, i) => {
        setData(e)
        setEdit(i)
    }

    const handleUpdate = () => {
        setinput((p) => [...p].map((e, i) => i == edit ? data : e))
        setData({ userName: "", userAge: "", userEmail: "" })
        alert("Data updated successfully")
        setEdit(null)
    }

    const handleDelete = (index) => {
        setinput((p) => [...p].filter((e, i) => i !== index))
    }

    return (
        <>
            <div className="min-h-screen bg-gray-100 p-6">

                <div className="max-w-5xl mx-auto">

                    {/* Heading */}
                    <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
                        Employee Management
                    </h1>

                    {/* Form */}
                    <div className="bg-white shadow-lg rounded-xl p-6 mb-8 max-w-xl mx-auto">

                        <h2 className="text-xl font-semibold text-gray-700 mb-5">
                            {edit == null ? "Add Employee" : "Update Employee"}
                        </h2>

                        <form onSubmit={handleclick} className="space-y-4">

                            <input
                                type="text"
                                onChange={handletext}
                                value={data.userName}
                                name="userName"
                                placeholder="Enter the Name"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <input
                                type="number"
                                onChange={handletext}
                                value={data.userAge}
                                name="userAge"
                                placeholder="Enter the Age"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <input
                                type="email"
                                onChange={handletext}
                                value={data.userEmail}
                                name="userEmail"
                                placeholder="Enter the Email"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            {edit == null ?
                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
                                >
                                    Add Employee
                                </button>
                                :
                                <button
                                    type="button"
                                    onClick={handleUpdate}
                                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
                                >
                                    Update Employee
                                </button>
                            }

                        </form>
                    </div>

                    {/* Employee List */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        {input.map((e, i) => (
                            <div
                                key={i}
                                className="bg-white shadow-md rounded-xl p-6 border border-gray-200 hover:shadow-xl transition"
                            >

                                <div className="flex justify-between items-center mb-4">

                                    <h2 className="text-xl font-bold text-gray-800">
                                        {e.userName}
                                    </h2>

                                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                        #{i + 1}
                                    </span>

                                </div>

                                <div className="space-y-2 text-gray-600">

                                    <p>
                                        <span className="font-semibold text-gray-800">Age:</span> {e.userAge}
                                    </p>

                                    <p className="break-all">
                                        <span className="font-semibold text-gray-800">Email:</span> {e.userEmail}
                                    </p>

                                </div>

                                <div className="flex gap-3 mt-5">

                                    <button
                                        onClick={() => handleEdit(e, i)}
                                        className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg font-semibold transition"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(i)}
                                        className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>

                    {/* Empty Message */}
                    {input.length === 0 && (
                        <p className="text-center text-gray-400 mt-8">
                            No employees added yet!
                        </p>
                    )}

                </div>
            </div>
        </>
    )
}

export default Data
