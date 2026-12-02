import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { QuoteForm } from './QuoteForm';

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
  defaultFrom?: string;
}

export function QuoteModal({ open, onClose, defaultFrom }: QuoteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="quote-dialog"
      aria-labelledby="quote-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="quote-dialog__header">
        <h2 id="quote-modal-title" style={{ margin: 0, fontSize: '1.25rem' }}>
          Request a Free Moving Quote
        </h2>
        <button
          type="button"
          className="quote-dialog__close"
          onClick={onClose}
          aria-label="Close quote modal"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="quote-dialog__body">
        <QuoteForm compact defaultFrom={defaultFrom} />
      </div>
    </dialog>
  );
}
