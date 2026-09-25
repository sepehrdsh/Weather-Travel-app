import { Link } from "react-router-dom";

function Modal({ setIsModalOpen }) {

  function handleClose() {
    setIsModalOpen(false);
  }

  return (
    <dialog open className="modal">
      <div className="modal-box relative">
        <button
          onClick={handleClose}
          className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 "
        >
          {" "}
          ✕{" "}
        </button>
        <h3 className="font-bold text-lg">
          برای دیدن علاقه‌مندی‌ها وارد شوید یا ثبت نام کنید
        </h3>
        <div className="modal-action">
          <Link to="/Login"><button className="btn btn-primary"> ورود </button></Link>
          <Link to="/Signup"><button className="btn btn-outline"> ثبت‌ نام </button></Link>
        </div>
      </div>
    </dialog>
  );
}
export default Modal;
