import React, { useState } from 'react'

const Obj = () => {
    const [product, setProduct] = useState({
        name: "Laptop",
        price: 45000,
        stock: 10
    })

    const handleClick = () => {
        setProduct((p) => ({ ...p, brand: "HP" }))
    }

    const handleUpdate = () => {
        const copy = { ...product, price: 50000 }
        setProduct(copy)
    }

    const handleincre = () => {
        setProduct((p) => ({ ...p, stock: p.stock + 1 }))
    }

    const handledere = () => {
        setProduct((p) => ({ ...p, stock: Math.max(0, p.stock - 1) }))
    }

    const handleDis = () => {
        setProduct((p) => ({ ...p, price: p.price * 0.9 }))
    }

    const handleDelete = () => {
        setProduct((p) => {
            const copy = { ...p }
            delete copy.brand
            return copy
        })
    }

    return (
        <div className="min-h-[60vh] bg-slate-100/70 dark:bg-black/30 flex items-center justify-center p-5 transition-colors">

            <div className="w-full max-w-2xl bg-white/95 dark:bg-white/5 border border-slate-200 dark:border-white/15 rounded-2xl shadow-xl p-6 md:p-8 backdrop-blur-md">

                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                        Product Management
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">
                        Manage your product details easily
                    </p>
                </div>

                {/* Product Details */}
                <div className="bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-xl p-6 mb-7">

                    <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-5">
                        Product Details
                    </h2>

                    <div className="grid grid-cols-2 gap-4">

                        <div className="bg-white dark:bg-white/5 p-4 rounded-lg border border-slate-200 dark:border-white/15">
                            <p className="text-sm text-slate-500 dark:text-slate-400">Product Name</p>
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                                {product.name}
                            </h3>
                        </div>

                        <div className="bg-white dark:bg-white/5 p-4 rounded-lg border border-slate-200 dark:border-white/15">
                            <p className="text-sm text-slate-500 dark:text-slate-400">Price</p>
                            <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-400">
                                ₹{product.price.toLocaleString("en-IN")}
                            </h3>
                        </div>

                        <div className="bg-white dark:bg-white/5 p-4 rounded-lg border border-slate-200 dark:border-white/15">
                            <p className="text-sm text-slate-500 dark:text-slate-400">Stock</p>
                            <h3 className="text-lg font-semibold text-sky-700 dark:text-sky-400">
                                {product.stock} Units
                            </h3>
                        </div>

                        <div className="bg-white dark:bg-white/5 p-4 rounded-lg border border-slate-200 dark:border-white/15">
                            <p className="text-sm text-slate-500 dark:text-slate-400">Brand</p>
                            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                                {product.brand || "Not Added"}
                            </h3>
                        </div>

                    </div>
                </div>

                {/* Actions */}
                <div>
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-4">
                        Manage Product
                    </h2>

                    <div className="grid grid-cols-2 gap-3">

                        <button
                            onClick={handleClick}
                            className="bg-slate-900 hover:bg-slate-700 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-black py-3 rounded-lg font-medium transition cursor-pointer">
                            + Add Brand
                        </button>

                        <button
                            onClick={handleUpdate}
                            className="bg-slate-700 hover:bg-slate-600 dark:bg-white/20 dark:hover:bg-white/30 text-white py-3 rounded-lg font-medium transition cursor-pointer">
                            Update Price
                        </button>

                        <button
                            onClick={handleincre}
                            className="bg-slate-800 hover:bg-slate-700 dark:bg-white/15 dark:hover:bg-white/25 text-white py-3 rounded-lg font-medium transition cursor-pointer">
                            + Increase Stock
                        </button>

                        <button
                            onClick={handledere}
                            className="bg-slate-600 hover:bg-slate-500 dark:bg-slate-700 dark:hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition cursor-pointer">
                            - Decrease Stock
                        </button>

                        <button
                            onClick={handleDis}
                            className="bg-slate-700 hover:bg-slate-800 dark:bg-white/20 dark:hover:bg-white/30 text-white py-3 rounded-lg font-medium transition cursor-pointer">
                            10% Discount
                        </button>

                        <button
                            onClick={handleDelete}
                            className="bg-slate-500 hover:bg-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700 border border-transparent dark:border-white/20 text-white py-3 rounded-lg font-medium transition cursor-pointer">
                            Delete Brand
                        </button>

                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-7">
                    Product Management System
                </p>

            </div>
        </div>
    )
}

export default Obj
