import TextField from './TextField.jsx'
import TextAreaField from './TextAreaField.jsx'
import RadioField from './RadioField.jsx'
import SelectField from './SelectField.jsx'

const ACADEMIC_YEARS = ['1st year', '2nd year', '3rd year', '4th year', '5th year', 'Graduate']

export default function Step1PersonalInfo({ data, errors, onChange }) {
  return (
    <div>
      <TextField name="fullName" label="Full Name" required value={data.fullName} onChange={(v) => onChange('fullName', v)} error={errors.fullName} placeholder="Enter your full name" />
      <TextField name="phone" label="Phone Number" required type="tel" value={data.phone} onChange={(v) => onChange('phone', v)} error={errors.phone} placeholder="e.g. 01012345678 or +201012345678" />
      <TextField name="whatsappNumber" label="WhatsApp Number (if different)" type="tel" value={data.whatsappNumber} onChange={(v) => onChange('whatsappNumber', v)} error={errors.whatsappNumber} placeholder="Leave blank if it is the same number" />
      <TextField name="email" label="Email Address" required type="email" value={data.email} onChange={(v) => onChange('email', v)} error={errors.email} placeholder="name@example.com" />
      <TextField name="university" label="University" required value={data.university} onChange={(v) => onChange('university', v)} error={errors.university} placeholder="e.g. Cairo University" />
      <TextField name="faculty" label="Faculty" required value={data.faculty} onChange={(v) => onChange('faculty', v)} error={errors.faculty} placeholder="e.g. Engineering" />
      <TextField name="department" label="Department / Major" required value={data.department} onChange={(v) => onChange('department', v)} error={errors.department} placeholder="Your department or major" />
      <SelectField name="academicYear" label="Academic Year" required value={data.academicYear} onChange={(v) => onChange('academicYear', v)} error={errors.academicYear} options={ACADEMIC_YEARS} />
      <RadioField name="heardAboutStp" label="How did you know about STP?" required value={data.heardAboutStp} onChange={(v) => onChange('heardAboutStp', v)} error={errors.heardAboutStp} options={['Friends', 'Media', 'Other']} />
      <TextAreaField name="whyJoinStp" label="Why do you want to join STP?" required value={data.whyJoinStp} onChange={(v) => onChange('whyJoinStp', v)} error={errors.whyJoinStp} />
      <RadioField name="hasStudentActivitiesExperience" label="Have you participated in any student activities before?" required value={data.hasStudentActivitiesExperience} onChange={(v) => onChange('hasStudentActivitiesExperience', v)} error={errors.hasStudentActivitiesExperience} options={['Yes', 'No']} />
      {data.hasStudentActivitiesExperience === 'Yes' && <TextAreaField name="studentActivitiesExperience" label="If yes, tell us about your previous experience and your role" value={data.studentActivitiesExperience} onChange={(v) => onChange('studentActivitiesExperience', v)} error={errors.studentActivitiesExperience} />}
    </div>
  )
}
