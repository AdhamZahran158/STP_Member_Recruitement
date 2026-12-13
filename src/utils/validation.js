import * as Yup from 'yup'

const PHONE_REGEX = /^(0\d{10}|\+20\d{10})$/
const ACADEMIC_YEARS = ['1st year', '2nd year', '3rd year', '4th year', '5th year', 'Graduate']
const COMMITTEES = [
  'BUSINESS_DEVELOPMENT', 'PUBLIC_RELATIONS', 'ACADEMIC_RELATIONS',
  'GRAPHIC_DESIGN', 'MARKETING', 'PHOTOGRAPHY', 'VIDEO_EDITING',
  'STARTUPS', 'ROBOTICS', 'PERSONAL_DEVELOPMENT', 'FILM_MAKING',
  'SUPPLY_CHAIN', 'DCR', 'FRONTEND', 'BACKEND', 'PEOPLE_AND_CULTURE', 'QUALITY_CONTROL',
  'EMBEDDED_FIRMWARE', 'EMBEDDED_AI', 'AGENTIC_AI',
]

const requiredText = (label) => Yup.string().trim().required(`${label} is required`)

const personalInformationSchema = Yup.object({
  fullName: requiredText('Full name'),
  phone: Yup.string().trim().required('Phone number is required').matches(PHONE_REGEX, 'Use an Egyptian number such as 01012345678 or +201012345678'),
  whatsappNumber: Yup.string().trim().test('whatsapp-format', 'Use an Egyptian number such as 01012345678 or +201012345678', (value) => !value || PHONE_REGEX.test(value)),
  email: Yup.string().trim().required('Email address is required').email('Please enter a valid email address'),
  university: requiredText('University'),
  faculty: requiredText('Faculty'),
  department: requiredText('Department / major'),
  academicYear: Yup.string().required('Please select your academic year').test('valid-academic-year', 'Please select a valid academic year', (value) => !value || ACADEMIC_YEARS.includes(value)),
  heardAboutStp: Yup.string().required('Please tell us how you heard about STP').test('valid-source', 'Please choose a valid option', (value) => !value || ['Friends', 'Media', 'Other'].includes(value)),
  whyJoinStp: requiredText('Your reason for joining STP'),
  hasStudentActivitiesExperience: Yup.string().required('Please select Yes or No').test('valid-activities-answer', 'Please choose Yes or No', (value) => !value || ['Yes', 'No'].includes(value)),
  studentActivitiesExperience: Yup.string().trim().notRequired(),
})

const committeeSelectionSchema = Yup.object({
  firstCommittee: Yup.string().required('Choose your first preference').test('valid-first-committee', 'Choose a valid committee', (value) => !value || COMMITTEES.includes(value)),
  secondCommittee: Yup.string().required('Choose your second preference').test('valid-second-committee', 'Choose a valid committee', (value) => !value || COMMITTEES.includes(value))
    .test('different-committees', 'Choose a different committee for each preference', function (value) {
      return !value || value !== this.parent.firstCommittee
    }),
})

const finalQuestionsSchema = Yup.object({
  learningGoals: requiredText('This question'),
  currentlyInOtherActivities: Yup.string().required('Please select Yes or No').test('valid-current-activities-answer', 'Please choose Yes or No', (value) => !value || ['Yes', 'No'].includes(value)),
  additionalInformation: Yup.string().trim().notRequired(),
})

export const schemas = [personalInformationSchema, committeeSelectionSchema, finalQuestionsSchema]

export async function validateStep(schema, data) {
  try {
    await schema.validate(data, { abortEarly: false })
    return {}
  } catch (error) {
    const errors = {}
    if (error.inner) {
      error.inner.forEach((validationError) => {
        if (validationError.path && !errors[validationError.path]) {
          errors[validationError.path] = validationError.message
        }
      })
    }
    return errors
  }
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}
