import { useState } from 'react'
import { committeeDescriptions, committeeGroups } from '../data/committeeInfo.js'

function CommitteePreference({ title, name, value, otherValue, onChange, error }) {
  const [openGroup, setOpenGroup] = useState(null)
  const [openInfo, setOpenInfo] = useState(null)

  return (
    <section className="preference-section">
      <h3>{title}</h3>
      {error && <div className="error-text preference-error">{error}</div>}
      <div className="committee-groups">
        {committeeGroups.map((group) => {
          const isOpen = openGroup === group.title
          const panelId = `${name}-${group.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`
          return (
            <div className="committee-group" key={group.title}>
              <button
                type="button"
                className="committee-group-toggle"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenGroup(isOpen ? null : group.title)}
              >
                <span>{group.title}</span><span aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <div className="committee-options" id={panelId}>
                  {group.committees.map((committee) => {
                    const info = committeeDescriptions[committee.id]
                    const infoOpen = openInfo === committee.id
                    const unavailable = otherValue === committee.id
                    return (
                      <div className="committee-option-wrap" key={committee.id}>
                        <div className={`committee-option ${value === committee.id ? 'selected' : ''}`}>
                          <label>
                            <input
                              type="radio"
                              name={name}
                              value={committee.id}
                              checked={value === committee.id}
                              disabled={unavailable}
                              onChange={() => onChange(name, committee.id)}
                            />
                            <span>{committee.label}</span>
                          </label>
                          <button
                            type="button"
                            className="committee-info-button"
                            aria-label={`Information about ${committee.label}`}
                            aria-expanded={infoOpen}
                            onClick={() => setOpenInfo(infoOpen ? null : committee.id)}
                          >i</button>
                        </div>
                        {infoOpen && (
                          <div className="committee-info-panel">
                            <strong>{info?.heading || committee.label}</strong>
                            {info?.summary && <p>{info.summary}</p>}
                            {info?.workshop && <p><b>Workshop:</b> {info.workshop}</p>}
                            <p><b>What you may do:</b></p>
                            {info?.whatWeDo ? (
                              <ul>{info.whatWeDo.map((item) => <li key={item}>{item}</li>)}</ul>
                            ) : <p>Committee details will be added soon.</p>}
                            {info?.skills && <p><b>Key skills:</b> {info.skills}.</p>}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default function CommitteeSelectionStep({ data, errors, onChange }) {
  return (
    <div className="committee-step">
      <p className="committee-intro">Choose two different committees in order of preference. Open a section to explore its committees and tap the ⓘ button to learn more.</p>
      <CommitteePreference
        title="1st preference"
        name="firstCommittee"
        value={data.firstCommittee || ''}
        otherValue={data.secondCommittee}
        onChange={onChange}
        error={errors.firstCommittee}
      />
      <CommitteePreference
        title="2nd preference"
        name="secondCommittee"
        value={data.secondCommittee || ''}
        otherValue={data.firstCommittee}
        onChange={onChange}
        error={errors.secondCommittee}
      />
    </div>
  )
}
