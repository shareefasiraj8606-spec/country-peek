function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__dot" />
      <span className="loader__dot" />
      <span className="loader__dot" />
      <span className="loader__text">Loading countries</span>
    </div>
  );
}

export default Loader;
