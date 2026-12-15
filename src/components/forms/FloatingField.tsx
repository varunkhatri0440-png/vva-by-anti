"use client";

import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

interface BaseFieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
}

type InputFieldProps = BaseFieldProps &
  InputHTMLAttributes<HTMLInputElement> & {
    as?: "input";
  };

type TextareaFieldProps = BaseFieldProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    as: "textarea";
  };

type SelectFieldProps = BaseFieldProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    as: "select";
    children: React.ReactNode;
  };

export type FloatingFieldProps = InputFieldProps | TextareaFieldProps | SelectFieldProps;

export function FloatingField(props: FloatingFieldProps) {
  const { id, label, error, required } = props;
  const errorId = error ? `${id}-error` : undefined;
  const controlClasses =
    "peer block w-full border-0 border-b border-forest/25 bg-transparent px-0 py-3 text-base text-forest placeholder:text-forest/45 focus:border-forest focus:outline-2 focus:outline-offset-4 focus:outline-forest";

  return (
    <div className="relative pb-2">
      <label
        htmlFor={id}
        className="text-forest/80 block text-[length:var(--text-label)] font-medium tracking-[0.16em] uppercase"
      >
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>

      {props.as === "textarea"
        ? (() => {
            const {
              as: _as,
              id: _id,
              label: _l,
              error: _e,
              className = "",
              ...rest
            } = props;
            void _as;
            void _id;
            void _l;
            void _e;
            return (
              <textarea
                id={id}
                aria-invalid={Boolean(error)}
                aria-describedby={errorId}
                className={`${controlClasses} min-h-[108px] resize-y ${className}`}
                {...rest}
              />
            );
          })()
        : props.as === "select"
          ? (() => {
              const {
                as: _as,
                id: _id,
                label: _l,
                error: _e,
                className = "",
                children,
                ...rest
              } = props;
              void _as;
              void _id;
              void _l;
              void _e;
              return (
                <select
                  id={id}
                  aria-invalid={Boolean(error)}
                  aria-describedby={errorId}
                  className={`${controlClasses} cursor-pointer ${className}`}
                  {...rest}
                >
                  {children}
                </select>
              );
            })()
          : (() => {
              const {
                as: _as,
                id: _id,
                label: _l,
                error: _e,
                className = "",
                ...rest
              } = props;
              void _as;
              void _id;
              void _l;
              void _e;
              return (
                <input
                  id={id}
                  aria-invalid={Boolean(error)}
                  aria-describedby={errorId}
                  className={`${controlClasses} ${className}`}
                  {...rest}
                />
              );
            })()}

      <span
        aria-hidden="true"
        className="bg-gold pointer-events-none block h-px w-full origin-left scale-x-0 transition-transform duration-300 peer-focus:scale-x-100"
      />

      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-xs font-medium text-[#8B261D]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
