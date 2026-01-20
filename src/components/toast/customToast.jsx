// src/components/toast/customToast.jsx
import toast from "react-hot-toast";

const ToastBox = (t, icon, message, style) => (
  <div
    className={`
      ${t.visible ? "animate-enter" : "animate-leave"}
      flex items-center gap-3 px-4 py-3 shadow-[0px_4px_12px_rgba(0,0,0,0.25)] relative
      rounded min-w-[300px]
    `}
    style={style}
  >
    {icon}

    <p className="text-xs flex-1">{message}</p>

    <button
      onClick={() => toast.dismiss(t.id)}
      className="text-white/70 hover:text-white text-lg font-bold ml-2"
    >
      ×
    </button>
  </div>
);

export const showToast = {
  success: (message) =>
    toast.custom((t) =>
      ToastBox(
        t,
        <img src="/assets/img/success.svg" className="size-5" />,
        message,
        {
          background: "#14841d",
          color: "#fff",
        }
      )
    ),

  error: (message) =>
    toast.custom((t) =>
      ToastBox(
        t,
        <img src="/assets/img/error.png" className="size-5" />,
        message,
        {
          background: "#dc2626",
          color: "#fff",
        }
      )
    ),

  warning: (message) =>
    toast.custom((t) =>
      ToastBox(
        t,
        <img src="/assets/img/warning.svg" className="size-5" />,
        message,
        {
          background: "#c99903",
          color: "#fff",
        }
      )
    ),

  info: (message) =>
    toast.custom((t) =>
      ToastBox(
        t,
        <img src="/assets/img/info.svg" className="size-5" />,
        message,
        {
          background: "#2369dc",
          color: "#fff",
        }
      )
    ),
};
