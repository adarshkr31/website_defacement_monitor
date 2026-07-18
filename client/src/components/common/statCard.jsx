function StatCard({ title, value, color, Icon }) {
  return (
    <div className="card shadow-sm border-0 h-100">
      <div className="card-body d-flex justify-content-between align-items-center">

        <div>
          <h6 className="text-muted">{title}</h6>

          <h2 className="fw-bold mt-2">
            {value}
          </h2>
        </div>

        <Icon className={`fs-1 text-${color}`} />

      </div>
    </div>
  );
}

export default StatCard;