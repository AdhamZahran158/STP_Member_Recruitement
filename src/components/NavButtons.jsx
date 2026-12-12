export default function NavButtons({ step, onBack, onNext, isLastStep, nextLabel }) {
  return (
    <div className="button-row">
      {step > 0 && (
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          Back
        </button>
      )}
      <button type="button" className="btn btn-primary" onClick={onNext}>
        {isLastStep ? 'Submit' : (nextLabel || 'Next')}
      </button>
    </div>
  )
}
