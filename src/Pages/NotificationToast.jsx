import { Toast, ToastContainer } from "react-bootstrap";

function NotificationToast({ show, message, onClose, bg = "dark" }) {
  return (
    <ToastContainer
      position="top-center"
      className="p-3 mt-3"
    >
      <Toast
        show={show}
        onClose={onClose}
        delay={2000}
        autohide
        bg={bg}
      >
        <Toast.Body className="text-white text-center fw-semibold">
          {message}
        </Toast.Body>
      </Toast>
    </ToastContainer>
  );
}

export default NotificationToast;
