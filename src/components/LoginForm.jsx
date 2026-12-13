import { useState } from 'react'
import { ArrowLeftIcon, Eye, EyeOffIcon, Loader2Icon } from "lucide-react"
import { Link } from 'react-router-dom';
import LoginLeftSide from './LoginLeftSide';
const LoginForm = ({ role, title, subtitle }) => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
    }
    return (
        <div className='min-h-screen flex flex-col md:flex-row'>
            <LoginLeftSide />
            <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 lg:p-16 bg-white">
                <div className="w-full max-w-md animate-fade-in">

                    <Link to='/login' className='inline-flex items-center gap-2 text-slate-400 hover:text-slate-700 text-sm mb-10 transition-colors'>
                        <ArrowLeftIcon size={16} /> Back to portals
                    </Link>

                    <div ClassName='mb-10 text-center md:text-left'>
                        <h1 className='text-2xl font-bold text-slate-800'>{title}</h1>
                        <p className="text-slate-500">{subtitle}</p>
                    </div>
                    {error && <p className='text-red-500 text-sm mb-4'>{error}</p>}

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-3.5 py-2.5 bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-lg text-sm shadow-2xs transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                                placeholder="john@gmail.com"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-3.5 pr-10 py-2.5 bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-lg text-sm shadow-2xs transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                                    placeholder="••••••••"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                                >
                                    {showPassword ? <EyeOffIcon size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-indigo-600 text-white py-2.5 px-4 rounded-lg text-sm font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        >

                           {loading ? <Loader2Icon 
                           className="animate-spin mr-2 h-4 w-4 text-white inline-block" size={16}
                           /> : "Login"}
                        </button>
                    </form>

                </div>
            </div>

        </div>
    )
}

export default LoginForm