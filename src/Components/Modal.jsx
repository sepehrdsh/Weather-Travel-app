import { Link } from "react-router-dom";

function Modal({ setIsModalOpen }) {

  function handleClose() {
    setIsModalOpen(false);
  }

  return (
    <div className="fixed inset-0 top-70  z-999 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="relative w-[90%] max-w-md rounded-3xl border border-indigo-400/30 bg-[#101d4a]/95 p-7 text-white shadow-[0_0_40px_rgba(37,99,235,0.3)]">
        <button onClick={handleClose} className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3 text-white hover:bg-white/10">
          ✕
        </button>
        <h3 className="mt-5 text-center text-lg font-bold leading-8"> برای دیدن علاقه‌مندی‌ها <br /> وارد شوید یا ثبت نام کنید </h3>
        <div className="mt-7 flex justify-center gap-3">
          <Link to="/Login"><button className="btn rounded-xl border-none bg-linear-to-r from-indigo-500 to-violet-500 text-white hover:from-indigo-400 hover:to-violet-400"> ورود </button></Link>
          <Link to="/Signup"><button className="btn rounded-xl border border-indigo-400/50 bg-transparent text-white hover:bg-indigo-500/20">  ثبت نام  </button></Link>
        </div>
      </div>
    </div>
  );
}

export default Modal;
