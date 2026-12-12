import RadioField from './RadioField.jsx'
import TextAreaField from './TextAreaField.jsx'

export default function FinalQuestionsStep({ data, errors, onChange }) {
  return (
    <div>
      <TextAreaField name="learningGoals" label="What would you like to learn or improve through this committee?" required value={data.learningGoals || ''} onChange={(v) => onChange('learningGoals', v)} error={errors.learningGoals} />
      <RadioField name="currentlyInOtherActivities" label="Are you currently involved in any other student activities?" required value={data.currentlyInOtherActivities || ''} onChange={(v) => onChange('currentlyInOtherActivities', v)} error={errors.currentlyInOtherActivities} options={['Yes', 'No']} />
      <TextAreaField name="additionalInformation" label="Is there anything else you'd like to share with us?" value={data.additionalInformation || ''} onChange={(v) => onChange('additionalInformation', v)} error={errors.additionalInformation} />
    </div>
  )
}
