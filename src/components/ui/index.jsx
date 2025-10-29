import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

// Provide very small, accessible UI primitives to satisfy imports.
// These are intentionally minimal and styled via className props passed in by the app.

export const Button = ({ children, className = '', onClick, disabled, variant, size }) => (
  <button
    className={`iq-button ${className}`}
    onClick={onClick}
    disabled={disabled}
    data-variant={variant}
    data-size={size}
  >
    {children}
  </button>
);

export const Card = ({ children, className = '' }) => (
  <div className={`iq-card ${className}`}>{children}</div>
);
export const CardHeader = ({ children, className = '' }) => (
  <div className={`iq-card-header ${className}`}>{children}</div>
);
export const CardTitle = ({ children, className = '' }) => (
  <div className={`iq-card-title ${className}`}>{children}</div>
);
export const CardDescription = ({ children, className = '' }) => (
  <div className={`iq-card-description ${className}`}>{children}</div>
);
export const CardContent = ({ children, className = '' }) => (
  <div className={`iq-card-content ${className}`}>{children}</div>
);

export const Label = ({ children, htmlFor, className = '' }) => (
  <label htmlFor={htmlFor} className={`iq-label ${className}`}>
    {children}
  </label>
);

// RadioGroup implementation using context so RadioGroupItem can communicate with the group
const RadioGroupContext = createContext(null);
export const RadioGroup = ({ children, value, onValueChange }) => (
  <RadioGroupContext.Provider value={{ value, onValueChange }}>{children}</RadioGroupContext.Provider>
);

export const RadioGroupItem = ({ value, id }) => {
  const ctx = useContext(RadioGroupContext);
  const checked = ctx?.value === value;
  return (
    <input
      type="radio"
      id={id}
      name={id}
      value={value}
      checked={checked}
      onChange={() => ctx?.onValueChange(value)}
      className="iq-radio"
    />
  );
};

// Basic Select implementation with a dropdown content
const SelectContext = createContext(null);
export const Select = ({ children, value, onValueChange }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  // close when clicking outside
  useEffect(() => {
    function onDoc(e) {
      if (!containerRef.current) return;
      if (open && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  return (
    <SelectContext.Provider value={{ value, onValueChange, open, setOpen, containerRef }}>
      <div className="iq-select" ref={containerRef}>{children}</div>
    </SelectContext.Provider>
  );
};

export const SelectTrigger = ({ children, id, className = '' }) => {
  const ctx = useContext(SelectContext);
  return (
    <button
      id={id}
      type="button"
      aria-haspopup="listbox"
      aria-expanded={ctx?.open ? 'true' : 'false'}
      className={`iq-select-trigger ${className}`}
      onClick={() => ctx.setOpen(!ctx.open)}
    >
      {children}
    </button>
  );
};

export const SelectValue = ({ placeholder }) => {
  const ctx = useContext(SelectContext);
  return <span className="iq-select-value">{ctx?.value || placeholder}</span>;
};

export const SelectContent = ({ children, className = '' }) => {
  const ctx = useContext(SelectContext);
  if (!ctx.open) return null;
  return (
    <div
      role="listbox"
      className={`select-content iq-select-content ${className}`}
      aria-hidden={ctx.open ? 'false' : 'true'}
    >
      {children}
    </div>
  );
};

export const SelectItem = ({ children, value, className = '' }) => {
  const ctx = useContext(SelectContext);
  return (
    <div
      role="option"
      tabIndex={0}
      aria-selected={ctx?.value === value ? 'true' : 'false'}
      className={`select-item iq-select-item ${ctx?.value === value ? 'selected' : ''} ${className}`}
      onClick={() => {
        ctx?.onValueChange(value);
        ctx?.setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          ctx?.onValueChange(value);
          ctx?.setOpen(false);
        }
      }}
    >
      {children}
    </div>
  );
};

// small export compatibility for imports like: import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue }
// (already exported above via named exports)

// Styling handled by `src/index.css` to provide a cohesive, responsive design.

export default null;
