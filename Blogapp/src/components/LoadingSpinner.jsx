const LoadingSpinner = ({ size = "md", text = "Loading..." }) => {
  const sizeClass = size === "sm" ? "spinner-border-sm" : ""

  return (
    <div className="d-flex justify-content-center align-items-center p-4">
      <div className={`spinner-border ${sizeClass}`} role="status">
        <span className="visually-hidden">{text}</span>
      </div>
      {text && <span className="ms-2">{text}</span>}
    </div>
  )
}

export default LoadingSpinner
