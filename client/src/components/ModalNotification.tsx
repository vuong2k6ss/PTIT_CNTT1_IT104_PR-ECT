import { useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faTimes } from '@fortawesome/free-solid-svg-icons';

interface Props {
  title: string;
  message: string;
  onClose: () => void;
}

export default function ModalNotification({ title, message, onClose }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 1000); 

    // Dọn dẹp timer khi component bị unmount
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-5 right-5 bg-white w-full max-w-sm rounded-lg shadow-lg flex items-start p-4 z-50 animate-fade-in-right">
      <div className="flex-shrink-0">
        <FontAwesomeIcon icon={faCheckCircle} className="h-6 w-6 text-green-500" />
      </div>
      <div className="ml-3 w-0 flex-1 pt-0.5">
        <p className="text-sm font-semibold text-gray-900">{title}</p>
        <p className="mt-1 text-sm text-gray-600">{message}</p>
      </div>
      <div className="ml-4 flex-shrink-0 flex">
        <button onClick={onClose} className="bg-white rounded-md inline-flex text-gray-400 hover:text-gray-500 focus:outline-none">
          <span className="sr-only">Close</span>
          <FontAwesomeIcon icon={faTimes} className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
