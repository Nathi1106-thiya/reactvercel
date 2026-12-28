
import { useState } from 'react'

const Task3 = () => {
    const [data, setData] = useState({
        EmployeeName: "",
        EmployeeAge: "",
        EmployeeEmail: ""
    })

    const [arr, setArr] = useState([])
    const [edit, setEdit] = useState(null)

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const handleClick = (e) => {
        e.preventDefault()
        setArr((p) => [...p, data])
        setData({ EmployeeName: "", EmployeeAge: "", EmployeeEmail: "" })
        alert("Data added succesfully")
    }

    const handleEdit = (element, i) => {
        setData(element)
        setEdit(i)
    }

    const handleDelete = (id) => {
        setArr((p) => [...p].filter((e, index) => index !== id))
    }

    const updateData = (e) => {
        e.preventDefault()
        setArr((p) => [...p].map((e, i) => i == edit ? { ...e, ...data } : e))
        setEdit(null)
        setData({ EmployeeName: "", EmployeeAge: "", EmployeeEmail: "" })
        alert("Data updated succesfully")
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-5xl mx-auto">

                {/* Heading */}
                <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">
                    Employee Management
                </h1>

                {/* Form Section */}
                <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg mb-10">

                    <h2 className="text-xl font-bold text-slate-700 mb-6">
                        {edit == null ? "Add New Employee" : "Update Employee"}
                    </h2>

                    <form onSubmit={edit == null ? handleClick : updateData}
                        className="space-y-5">

                        <div>
                            <label className="block text-sm font-semibold text-slate-600 mb-2">
                                Employee Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter the name"
                                onChange={handleChange}
                                value={data.EmployeeName}
                                name="EmployeeName"
                                required
                                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-600 mb-2">
                                Employee Age
                            </label>

                            <input
                                type="number"
                                placeholder="Enter the age"
                                onChange={handleChange}
                                value={data.EmployeeAge}
                                name="EmployeeAge"
                                required
                                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-600 mb-2">
                                Employee Email
                            </label>

                            <input
                                type="email"
                                placeholder="Enter the email"
                                onChange={handleChange}
                                value={data.EmployeeEmail}
                                name="EmployeeEmail"
                                required
                                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        {edit == null ?
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
                            >
                                + Add Employee
                            </button>
                            :
                            <button
                                type="submit"
                                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition duration-300"
                            >
                                Update Employee
                            </button>
                        } 

                    </form>
                </div>

                {/* Employee Cards */}
                <div className="flex justify-between items-center mb-5">

                    <h2 className="text-2xl font-bold text-slate-800">
                        Employee List
                    </h2>

                    <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold text-sm">
                        Total: {arr.length}
                    </span>

                </div>

                {arr.length == 0 ?
                    <div className="bg-white rounded-xl p-10 text-center shadow">
                        <h2 className="text-lg font-semibold text-slate-400">
                            No Data Found!
                        </h2>
                        <p className="text-sm text-slate-400 mt-2">
                            Add your first employee using the form.
                        </p>
                    </div>
                    :
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {arr.map((e, i) => (
                            <div
                                key={i}
                                className="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-xl transition duration-300"
                            >

                                <div className="flex justify-between items-center mb-5">

                                    <h2 className="text-xl font-bold text-slate-800">
                                        {e.EmployeeName}
                                    </h2>

                                    <span className="bg-blue-100 text-blue-600 text-xs font-bold px-3 py-1 rounded-full">
                                        #{i + 1}
                                    </span>

                                </div>

                                <div className="space-y-3 text-slate-600">

                                    <p>
                                        <span className="font-semibold text-slate-800">
                                            Age:
                                        </span> {e.EmployeeAge}
                                    </p>

                                    <p className="break-all">
                                        <span className="font-semibold text-slate-800">
                                            Email:
                                        </span> {e.EmployeeEmail}
                                    </p>

                                </div>

                                <div className="flex gap-3 mt-6">

                                    <button
                                        onClick={() => handleEdit(e, i)}
                                        className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-lg font-semibold transition"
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
                }

            </div>
        </div>
    )
}

export default Task3
