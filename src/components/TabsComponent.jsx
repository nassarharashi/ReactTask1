import { useState } from 'react'

const tabContent = {
  Overview: 'This is a simple overview section for the React practice tasks.',
  Lessons: 'Lessons tab includes state, effects, forms, and component patterns.',
  Reviews: 'Reviews tab can be used to summarize what you learned today.',
}

function TabsComponent() {
  const [activeTab, setActiveTab] = useState('Overview')
  const tabs = ['Overview', 'Lessons', 'Reviews']

  return (
    <div className="challenge-content">
      <div className="row">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? 'active-tab' : ''}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <p>{tabContent[activeTab]}</p>
    </div>
  )
}

export default TabsComponent