import { useState } from 'react'
import Header from './components/Header.jsx'
import StepIndicator from './components/StepIndicator.jsx'
import Step1PersonalInfo from './components/Step1PersonalInfo.jsx'
import CommitteeSelectionStep from './components/CommitteeSelectionStep.jsx'
import FinalQuestionsStep from './components/FinalQuestionsStep.jsx'
import WelcomePage from './components/WelcomePage.jsx'
import NavButtons from './components/NavButtons.jsx'
import SuccessScreen from './components/SuccessScreen.jsx'
import { schemas, validateStep, hasErrors } from './utils/validation.js'

const INITIAL_PERSONAL = {
  fullName: '', phone: '', whatsappNumber: '', email: '', university: '', faculty: '',
  department: '', academicYear: '', heardAboutStp: '',
  whyJoinStp: '', hasStudentActivitiesExperience: '', studentActivitiesExperience: '',
}

export default function App() {
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionSuccess, setSubmissionSuccess] = useState(true)
  const [personalData, setPersonalData] = useState(INITIAL_PERSONAL)
  const [committeeData, setCommitteeData] = useState({ firstCommittee: '', secondCommittee: '' })
  const [questionData, setQuestionData] = useState({ learningGoals: '', currentlyInOtherActivities: '', additionalInformation: '' })
  const [errors, setErrors] = useState({})

  function update(setter, field, value) {
    setter((previous) => ({ ...previous, [field]: value }))
  }

  async function handleNext() {
    if (step === 0) {
      setStep(1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const dataByStep = { 1: personalData, 2: committeeData, 3: questionData }
    const stepErrors = await validateStep(schemas[step - 1], dataByStep[step])
    setErrors(stepErrors)

    if (hasErrors(stepErrors)) {
      const firstErrorField = Object.keys(stepErrors)[0]
      const firstInvalidField = document.querySelector(`[name="${firstErrorField}"]`) || document.querySelector('.committee-step')
      firstInvalidField?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    if (step < 3) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      await submitApplication()
    }
  }

  function handleBack() {
    setErrors({})
    setStep((current) => Math.max(0, current - 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function submitApplication() {
    setIsSubmitting(true)
    setSubmissionSuccess(true)

    const formattedPayload = {
      applicantDetails: {
        fullName: personalData.fullName,
        phone: personalData.phone,
        whatsappNumber: personalData.whatsappNumber || null,
        email: personalData.email,
        university: personalData.university,
        faculty: personalData.faculty,
        department: personalData.department,
        academicYear: personalData.academicYear,
        heardAboutStp: personalData.heardAboutStp,
        whyJoinStp: personalData.whyJoinStp,
        hasStudentActivitiesExperience: personalData.hasStudentActivitiesExperience,
        studentActivitiesExperience: personalData.studentActivitiesExperience || null,
      },
      stpAndCommitteeSelection: {
        firstCommittee: committeeData.firstCommittee,
        secondCommittee: committeeData.secondCommittee,
      },
      applicationQuestions: {
        learningGoals: questionData.learningGoals,
        currentlyInOtherActivities: questionData.currentlyInOtherActivities,
        additionalInformation: questionData.additionalInformation || null,
      },
      meta: { submittedAt: new Date().toISOString(), formVersion: '2027.1', status: 'SUBMITTED' },
    }

    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
      const response = await fetch(`${API_BASE_URL}/api/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formattedPayload),
      })
      const resData = await response.json()
      setSubmissionSuccess(response.ok && resData.success)
      if (!response.ok || !resData.success) console.error('Backend submission failed:', resData)
    } catch (error) {
      console.error('Submission error:', error)
      setSubmissionSuccess(false)
    } finally {
      setIsSubmitting(false)
      setSubmitted(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function handleRestart() {
    setPersonalData(INITIAL_PERSONAL)
    setCommitteeData({ firstCommittee: '', secondCommittee: '' })
    setQuestionData({ learningGoals: '', currentlyInOtherActivities: '', additionalInformation: '' })
    setErrors({})
    setStep(0)
    setSubmitted(false)
    setSubmissionSuccess(true)
  }

  if (submitted) {
    return <div className="app-container"><Header /><div className="form-card"><SuccessScreen fullName={personalData.fullName} isSuccess={submissionSuccess} onRestart={handleRestart} /></div></div>
  }

  return (
    <div className="app-container">
      <Header />
      <div className="form-card">
        {isSubmitting ? (
          <div className="success-wrap"><div className="success-icon">...</div><h2>Submitting your application</h2><p>Please wait while we save your application.</p></div>
        ) : step === 0 ? (
          <>
            <WelcomePage />
            <NavButtons step={0} onBack={handleBack} onNext={handleNext} isLastStep={false} nextLabel="Start application" />
          </>
        ) : (
          <>
            <StepIndicator currentStep={step} />
            {step === 1 && <Step1PersonalInfo data={personalData} errors={errors} onChange={(field, value) => update(setPersonalData, field, value)} />}
            {step === 2 && <CommitteeSelectionStep data={committeeData} errors={errors} onChange={(field, value) => update(setCommitteeData, field, value)} />}
            {step === 3 && <FinalQuestionsStep data={questionData} errors={errors} onChange={(field, value) => update(setQuestionData, field, value)} />}
            <NavButtons step={step} onBack={handleBack} onNext={handleNext} isLastStep={step === 3} />
          </>
        )}
      </div>
    </div>
  )
}
