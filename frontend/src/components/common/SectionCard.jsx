import React from "react";

export default function SectionCard({ title, subtitle, actions, children, className = "", testId }) {
  return (
    <div className={`tf-card ${className}`} data-testid={testId}>
      {(title || actions) && (
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-tf-borderLight">
          <div>
            {title && (
              <h3 className="font-display text-lg tracking-tight text-tf-text">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-tf-textMuted mt-0.5">{subtitle}</p>
            )}
          </div>
          {actions && <div>{actions}</div>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}
