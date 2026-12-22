import logoDog from '../assets/dog-hand.webp'
import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router'
import { ToastContainer } from 'react-toastify'

import { useFetch } from '../hooks/useFetch'


const Reset = () => {
    const [tokenback, setTokenBack] = useState(false)

    const { token } = useParams()
    const navigate = useNavigate()
    const { fetchDataBackend, loading } = useFetch()
    const { register, handleSubmit, formState: { errors } } = useForm()

    useEffect(() => {
        const verifyToken = async () => {
            const url = `${import.meta.env.VITE_BACKEND_URL}/recuperarpassword/${token}`
            const response = await fetchDataBackend(url)
            if (response) setTokenBack(true)
        }

        verifyToken()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token])

    const resetPassword = async (dataForm) => {
        const url = `${import.meta.env.VITE_BACKEND_URL}/nuevopassword/${token}`
        const response = await fetchDataBackend(url, dataForm, "POST")
        if (response) navigate("/login")
    }

    return (
        <div className="flex flex-col items-center justify-center h-screen">

            <ToastContainer/>

            <h1 className="text-3xl font-semibold mb-2 text-center text-gray-500">
                Bienvenido nuevamente
            </h1>
            <small className="text-gray-400 block my-4 text-sm">
                Pro favor, ingrese los siguientes datos
            </small>
            <img
                className="object-cover h-80 w-80 rounded-full border-4 border-solid border-slate-600"
                src={logoDog}
                alt="image description"
            />

            {tokenback && (

                <form className="w-80" onSubmit={handleSubmit(resetPassword)}>

                    <div className="mb-1">

                        {/* Campo nueva contraseña */}
                        <label className="mb-2 block text-sm font-semibold">Nueva contraseña</label>
                        <input type="password" placeholder="Ingresa tu nueva contraseña"
                            className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                            {...register("password", { required: "La contraseña es obligatoria" })}
                        />
                        {errors.password && <p className="text-red-800">{errors.password.message}</p>}


                        {/* Campo repetir contraseña */}
                        <label className="mb-2 block text-sm font-semibold">Confirmar contraseña</label>
                        <input type="password" placeholder="Repite tu contraseña"
                            className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                            {...register("confirmpassword", { required: "Debes confirmar la contraseña" })}
                        />
                        {errors.confirmpassword && <p className="text-red-800">{errors.confirmpassword.message}</p>}

                    </div>

                    <div className="mb-3">
                        <button className="bg-gray-600 text-slate-300 border py-2 
                        w-full rounded-xl mt-5 hover:scale-105 duration-300 hover:bg-gray-900 
                        hover:text-white" disabled={loading}>
                            Enviar
                        </button>

                    </div>

                </form>
            )}
        </div>
    )
}

export default Reset
