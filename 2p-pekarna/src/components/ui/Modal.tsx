import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { Icon } from "./Icon";
import { useModalOpen } from "../../hooks/useModalOpen";

type Props = {
  children: ReactNode;
  onClose: () => void;
  /** Popisek zavíracího tlačítka — z i18n. */
  closeLabel: string;
  labelledBy?: string;
  className?: string;
  manageFocus?: boolean;
};

/**
 * Sdílený dialog. Zavírá klikem mimo, Escapem i křížkem;
 * pod sebou zamyká rolování stránky.
 */
export function Modal({
  children,
  onClose,
  closeLabel,
  labelledBy,
  className = "",
  manageFocus = false,
}: Props) {
  useModalOpen(true, onClose);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!manageFocus) return;
    const previous = document.activeElement;
    closeRef.current?.focus({ preventScroll: true });

    return () => {
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [manageFocus]);

  const keepFocusInside = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!manageFocus || event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>("button:not(:disabled), a[href]");
    const first = controls[0];
    const last = controls[controls.length - 1];
    const from = event.shiftKey ? first : last;
    const to = event.shiftKey ? last : first;

    if (document.activeElement === from) {
      event.preventDefault();
      to.focus();
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`modal ${className}`.trim()} onKeyDown={keepFocusInside}>
        <button
          ref={closeRef}
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label={closeLabel}
        >
          <Icon name="close" size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}
