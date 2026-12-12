const STEP_LABELS = {
  1: 'Personal information: Tell us about you!',
  2: 'Choose your preferred committees',
  3: 'A few more questions',
}

export default function StepIndicator({ currentStep }) {
  return (
    <>
      <div className="step-indicator" aria-label={`Step ${currentStep} of 3`}>
        {[1, 2, 3].map((step) => {
          let className = 'step-circle'
          if (step === currentStep) className += ' active'
          else if (step < currentStep) className += ' completed'

          return <div key={step} className={className}>{step}</div>
        })}
      </div>
      <div className="step-label-wrap">
        <span className="step-label">{STEP_LABELS[currentStep]}</span>
      </div>
    </>
  )
}
