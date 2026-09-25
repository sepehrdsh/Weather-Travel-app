import { useContext, useState } from "react";
import LSbackground from "../assets/Images/LSbackground.png";
import Logo from "../assets/Images/Logo.png";
import { LogIn } from "lucide-react";
import { AuthContext } from "../Context/AuthenticateContext";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import { EyeOff } from "lucide-react";
import { Eye } from "lucide-react";
import { Lock } from "lucide-react";

function Login () {



    const { username , password , setUsername , setPassword , setUser } = useContext(AuthContext);
    const [error , setError] = useState(false);
    const navigate = useNavigate();
    const [showPassword , setShowPassword] = useState(false);

    function handleLogin (e) {
        e.preventDefault();
        const savedUser = JSON.parse(localStorage.getItem("registeredUser"));

        if(savedUser && savedUser.username === username && savedUser.password === password) {
            setUser(savedUser);
            localStorage.setItem("currentUser" , JSON.stringify(savedUser));
            navigate("/");

        } 
         else {
            setError("Something Not correct")
        }
    }


return (
        <section dir="ltr" className="min-h-screen w-full relative flex items-center justify-center p-6 overflow-hidden">
            <img src={LSbackground} alt="" className="absolute inset-0 w-full h-full object-cover blur-md scale-110" />
            <div className="absolute inset-0 bg-black/10"></div>

            <div className="relative z-10 flex w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl bg-white">
                <div className="hidden md:block md:w-1/2 relative">
                    <img src={LSbackground} alt="LoginSignup-bg" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>
                    <div dir="rtl" className="absolute top-8 left-8 right-8 text-white">
                        <div className="flex items-center gap-2 mb-6">
                            <img src={Logo} alt="logo" className="w-8" />
                            <span className="text-xl font-bold">SkyNow</span>
                        </div>
                        <h4 className="text-2xl font-bold mb-2"> دنیا منتظر شماست.. </h4>
                        <p className="text-white/80 text-sm leading-7"> با اسکای‌ناو، قبل از سفر، آب و هوا و اطلاعات کلی مقصدتان را ببینید. </p>
                    </div>
                </div>

                <div dir="rtl" className="w-full md:w-1/2 flex flex-col items-center justify-center px-8 py-12 md:px-12">
                    <div className="flex items-center gap-2 mb-4">
                        <img src={Logo} alt="logo-auth" className="w-8" />
                        <span className="text-xl font-bold text-primary">SkyNow</span>
                    </div>
                    <h4 className="text-2xl font-bold mb-1"> ورود </h4>
                    <p className="text-base-content/60 text-sm mb-6 text-center"> برای استفاده از امکانات کامل سایت، وارد شوید. </p>

                    <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="ایمیل"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="input input-bordered w-full pr-10 text-right rounded-xl"
                            />
                            <Mail className="size-5 text-base-content/40 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="رمز عبور"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input input-bordered w-full pr-10 pl-10 text-right rounded-xl"
                            />
                            <Lock className="size-5 text-base-content/40 absolute right-3 top-1/2 -translate-y-1/2" />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
                            >
                                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                            </button>
                        </div>

                        <button type="submit" className="btn btn-primary w-full rounded-xl gap-2 mt-2">
                            ورود <LogIn className="size-5" />
                        </button>

                        {error && <p className="text-error text-sm text-center">{error}</p>}
                    </form>
                </div>
            </div>
        </section>
    );
}

export default Login;