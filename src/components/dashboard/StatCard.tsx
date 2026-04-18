import React from "react";

type StatCardProps = {
  title: string;
  value: string;
  icon: string; // fontawesome class e.g. "fas fa-briefcase"
  variant?:
    | "primary"
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "secondary"
    | "dark";
  subText?: string;
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  variant = "primary",
  subText,
}) => {
  // Kaiadmin uses icon-* classes, but we can map to bootstrap-ish backgrounds
  const variantClass =
    variant === "primary"
      ? "bg-primary"
      : variant === "success"
        ? "bg-success"
        : variant === "warning"
          ? "bg-warning text-dark"
          : variant === "danger"
            ? "bg-danger"
            : variant === "info"
              ? "bg-info text-dark"
              : variant === "secondary"
                ? "bg-secondary"
                : variant === "dark"
                  ? "bg-dark"
                  : "bg-primary";

  return (
    <div className="card card-stats card-round h-100 w-100">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-icon">
            <div
              className={`icon-big text-center ${variantClass} bubble-shadow-small rounded-3`}
            >
              <i className={icon} />
            </div>
          </div>

          <div className="col col-stats ms-3">
            <div className="numbers">
              <p className="card-category mb-1 text-muted">{title}</p>
              <h4 className="card-title mb-0">{value}</h4>
              {subText ? <small className="text-muted">{subText}</small> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
