import { Link } from "react-router-dom";
import Modal from "./Modal";


function AuthModal ({setModalType , type}) {


function handleClose () {
    setModalType(null);
}



return (
    <Modal onClose={handleClose}>
        <div>
        {type === "favorites" ? (
        <h3 className="mt-5 text-center text-lg font-bold leading-8"> برای دیدن علاقه‌مندی‌ها <br /> وارد شوید یا ثبت نام کنید </h3>
        ) : type === "trips" ? (
        <h3 className="mt-5 text-center text-lg font-bold leading-8"> برای دیدن سفر های من <br /> وارد شوید یا ثبت نام کنید </h3>
        ) : ( 
        <h3></h3>
        )}
        <div className="mt-7 flex justify-center gap-3">
        <Link to="/Login"><button className="btn rounded-xl border-none bg-linear-to-r from-indigo-500 to-violet-500 text-white hover:from-indigo-400 hover:to-violet-400"> ورود </button></Link>
        <Link to="/Signup"><button className="btn rounded-xl border border-indigo-400/50 bg-transparent text-white hover:bg-indigo-500/20">  ثبت نام  </button></Link>
        </div>
        </div>
    </Modal>
)
}
export default AuthModal;