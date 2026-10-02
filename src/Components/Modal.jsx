import { createPortal } from "react-dom";

function Modal({ onClose , children }) {



  return createPortal (
    <div className="fixed inset-0  z-999 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="relative  w-[90%]  max-w-md rounded-3xl border border-indigo-400/30 bg-[#101d4a]/95 p-10 text-white shadow-[0_0_40px_rgba(37,99,235,0.3)]" onClick={(e) =>e.stopPropagation()}>
        <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3 text-white hover:bg-white/10">
          ✕
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}

export default Modal;