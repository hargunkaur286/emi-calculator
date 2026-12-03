export default function Field({ id, label, value, onChange, onBlur, error, prefix, suffix, range, onRange, hint }) {
  const clamped = range ? Math.min(range.max, Math.max(range.min, range.value ?? range.min)) : 0;
  return (
    <div className={`field${error ? " has-error" : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className="field-box">
        {prefix && <span className="affix">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        />
        {suffix && <span className="affix">{suffix}</span>}
      </div>
      {range && (
        <input
          className="slider"
          type="range"
          min={range.min}
          max={range.max}
          step={range.step}
          value={clamped}
          onChange={(e) => onRange(Number(e.target.value))}
          aria-label={`${label} slider`}
          tabIndex={-1}
        />
      )}
      {range && (
        <div className="range-ends">
          <span>{range.minLabel}</span>
          <span>{range.maxLabel}</span>
        </div>
      )}
      {error ? (
        <p className="field-error" id={`${id}-error`} role="alert">{error}</p>
      ) : hint ? (
        <p className="field-hint" id={`${id}-hint`}>{hint}</p>
      ) : null}
    </div>
  );
}
