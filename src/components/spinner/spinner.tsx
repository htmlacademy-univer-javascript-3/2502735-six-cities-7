function Spinner(): JSX.Element {
  return (
    <div
      className="spinner"
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '300px',
      }}
      role="status"
      aria-live="polite"
    >
      <b className="cities__status">Loading...</b>
    </div>
  );
}

export default Spinner;
