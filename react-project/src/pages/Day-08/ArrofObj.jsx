import React, { useState } from 'react'

const ArrofObj = () => {
    const [employees, setEmployees] = useState([
        { id: 1, name: "Arun", salary: 25000 },
        { id: 2, name: "Kumar", salary: 30000 },
        { id: 3, name: "Priya", salary: 35000 }
    ])

    const handleNew = () => {
        const copy = [...employees, {
            id: 4,
            name: "Nathi",
            salary: 50000
        }]
        setEmployees(copy)
    }

    return (
        <div className="min-h-[60vh] bg-slate-100/70 dark:bg-black/30 p-6 transition-colors">

            <div className="max-w-3xl mx-auto">

                <h1 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-8">
                    Employee Management
                </h1>

                <div className="bg-white/95 dark:bg-white/5 border border-slate-200 dark:border-white/15 rounded-2xl shadow-xl p-6 mb-6 backdrop-blur-md">

                    <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-4">
                        Employee List
                    </h2>

                    <div className="space-y-4">

                        {employees.map((e) => (
                            <div
                                key={e.id}
                                className="bg-slate-50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-lg p-4 flex items-center justify-between"
                            >
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                                        {e.name}
                                    </h2>

                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                        Employee ID: {e.id}
                                    </p>

                                    <p className="text-emerald-700 dark:text-emerald-400 font-semibold mt-1">
                                        Salary: ₹{e.salary.toLocaleString("en-IN")}
                                    </p>
                                </div>
                            </div>
                        ))}

                    </div>

                    <button
                        onClick={handleNew}
                        className="w-full mt-6 bg-slate-900 hover:bg-slate-700 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-black font-semibold py-3 rounded-lg transition cursor-pointer"
                    >
                        + Add Employee
                    </button>

                </div>

                <p className="text-center text-sm text-slate-600 dark:text-slate-400">
                    Total Employees: {employees.length}
                </p>

            </div>

        </div>
    )
}

export default ArrofObj
