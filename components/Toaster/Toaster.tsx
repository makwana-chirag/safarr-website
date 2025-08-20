import { toast, ToastContainer, Zoom } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./toaster.scss";

export enum ToasterType {
  error = "error",
  info = "info",
  success = "success",
}

export const Toaster = (type: ToasterType, message: string) => {
  if (typeof window !== "undefined") {
    toast.dismiss();
    if (type === ToasterType.success) {
      toast.success(message, {
        position: "top-center",
        bodyStyle: {
          width: "fit-content",
        },
        style: {
          width: "fit-content",
          whiteSpace: window.innerWidth <= 480 ? "pre-wrap" : "nowrap",
          textAlign: "center",
          margin: "0 auto",
          overflow: "visible",
        },
      });
    } else if (type === ToasterType.info) {
      toast.info(message, {
        position: "top-center",
        bodyStyle: {
          width: "fit-content",
        },
        style: {
          width: "fit-content",
          whiteSpace: window.innerWidth <= 480 ? "pre-wrap" : "nowrap",
          textAlign: "center",
          margin: "0 auto",
          overflow: "visible",
        },
      });
    } else {
      toast.error(message, {
        position: "top-center",

        bodyStyle: {
          width: "fit-content",
        },
        style: {
          width: "fit-content",
          whiteSpace: window.innerWidth <= 480 ? "pre-wrap" : "nowrap",
          textAlign: "center",
          margin: "0 auto",
          overflow: "visible",
        },
      });
    }
  }
};

export const ToastNotification = () => (
  <ToastContainer
    position="top-center"
    autoClose={3000}
    hideProgressBar
    newestOnTop={false}
    closeOnClick
    rtl={false}
    stacked
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="dark"
    transition={Zoom}
    toastStyle={{
      maxWidth: "100%",
      width: "auto",
      whiteSpace: "pre-wrap",
      overflow: "visible",
    }}
  />
);
