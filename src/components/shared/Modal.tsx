import { useEffect } from "react";
import type { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (data?: any) => void;           
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  showFooter?: boolean;            
  submitLabel?: string;            
  cancelLabel?: string;            
  isLoading?: boolean;             
  disableSubmit?: boolean;
  formData?: any;         
}

const sizeClasses = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
};

export default function Modal({
  isOpen,
  onClose,
  onSubmit,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  closeOnOverlayClick = true,
  showFooter = true,
  submitLabel = 'Guardar',
  cancelLabel = 'Cancelar',
  isLoading = false,
  disableSubmit = false,
  formData,
}: ModalProps) {
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleOverlayClick = () => {
    if (closeOnOverlayClick) {
      onClose();
    }
  };

  const handleSubmit = () => {
    if (onSubmit && !isLoading && !disableSubmit) {
      onSubmit(formData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div 
        className={`modal-container ${sizeClasses[size]}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          {showCloseButton && (
            <button 
              className="modal-close" 
              onClick={onClose}
              aria-label="Cerrar"
            >
              ✕
            </button>
          )}
        </div>
        
        {/* BODY */}
        <div className="modal-body">
          {children}
        </div>
        
        {/* FOOTER */}
        {showFooter && (
          <div className="modal-footer">
            <button 
              className="modal-btn cancel" 
              onClick={onClose}
              disabled={isLoading}
            >
              {cancelLabel}
            </button>
            
            {onSubmit && (
              <button 
                className="modal-btn submit" 
                onClick={handleSubmit}
                disabled={isLoading || disableSubmit}
              >
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Procesando...
                  </>
                ) : (
                  submitLabel
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
