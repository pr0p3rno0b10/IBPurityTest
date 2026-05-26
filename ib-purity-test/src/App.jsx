import { useState } from 'react'
import './App.css'

const BANNER_IMAGE = '/IBPurityTestLogo.png'

const IB_QUESTIONS = [
  'Had a breakdown because of CAS.',
  'Made up a CAS reflection from memory.',
  'Called something CAS just because you left the house.',
  'Used "personal growth" in a CAS reflection without meaning it.',
  'Had no idea how many CAS experiences you actually needed.',
  'Did a CAS project mostly for the requirement.',
  'Uploaded a CAS photo that barely proved anything.',
  'Realized too late that your CAS experience needed a supervisor.',
  'Said "this is good for TOK" unironically.',
  "Didn't understand TOK for most of DP1.",
  "Still didn't understand TOK in DP2.",
  'Used "knowledge framework" without knowing what it meant.',
  'Changed your TOK exhibition objects last minute.',
  'Used a personal example in TOK that felt forced.',
  'Said "it depends on perspective" as your main argument.',
  'Wrote a TOK paragraph and then realized it said almost nothing.',
  'Used an example in TOK that even you did not fully understand.',
  'Changed your EE topic after already writing more than 1,000 words.',
  'Regretted your EE subject choice.',
  'Had an EE supervisor who gave almost no useful feedback.',
  'Wrote your EE reflection the day it was due.',
  'Pretended your EE research question was more focused than it actually was.',
  'Used ChatGPT or another AI tool to "help brainstorm" an IA or EE.',
  'Panicked over whether something counted as plagiarism.',
  'Started an IA less than a week before the deadline.',
  'Started an IA the night before it was due.',
  'Submitted an IA without fully understanding your own conclusion.',
  'Had a teacher change a deadline with almost no warning.',
  'Had multiple major deadlines in the same week.',
  'Submitted something at 11:59 p.m.',
  'Submitted something after the deadline and hoped no one noticed.',
  'Missed 50% of IA deadlines',
  'Missed 70% of IA deadlines',
  'Missed 90%+ of IA deadlines',
  'At risk of failing IB because of AI usage',
  'Had to go back to school after exams because of CAS',
  'Done an assignment right before the deadline just to have it extended',
  'Realized your IA topic was terrible only after collecting all the data.',
  'Regretted at least one HL choice.',
  'Had an SL subject that felt harder than an HL.',
  'Thought your Group 4 project was chaotic.',
  'Made up an evaluation point for a science IA.',
  'Clowned any of the three ESS, Business or Math AI students or all of them',
  'Picked an HL because you thought it "looked impressive" for university applications.',
  'Chose an SL thinking it would be easy and then got humbled immediately.',
  'Switched subjects and acted like it was part of your master plan.',
  `Called someone's entire subject combination "free points."`,
  'Begged your teacher for a higher predicted grade',
  'Manipulate your teacher for a higher predicted grade',
  'Threatened your teacher for a higher predicted grade',
  'Had a predicted grade that felt too low.',
  'Had a predicted grade that felt suspiciously generous.',
  'Done 3 years worth of past papers',
  'Done 5 years worth of past papers',
  'Done 10+ years worth of past papers',
  'Made a study schedule and immediately ignored it.',
  'Made a beautiful revision timetable instead of revising.',
  'Watched study videos to feel productive.',
  'Rewrote notes instead of doing practice questions.',
  'Realized you had been studying the wrong syllabus section.',
  'Only learned a topic properly right before the exam.',
  'Looked at a past paper and felt personally attacked.',
  'Opened a markscheme and understood the answer only after seeing it.',
  'Used markscheme wording in your own notes.',
  'Memorized a definition word-for-word.',
  'Tried to predict exam questions.',
  'Asked for "common exam questions" the night before.',
  'Learned an entire topic from YouTube.',
  'Trusted a random revision website more than your textbook.',
  'Said "one mark could literally ruin my life."',
  'Had a mock exam destroy your confidence.',
  'Had a mock exam give you false confidence.',
  `Wrote an English essay where you weren't fully sure what the author meant.`,
  'Used "juxtaposition," "diction," or "imagery" to sound smarter.',
  'Memorized quotes the morning of an exam.',
  'Used the same quote for multiple essay points.',
  'Checked grade boundaries obsessively.',
  'Complained about IB grade boundaries.',
  'Walked out of an exam and immediately discussed answers.',
  'Walked out of an exam and immediately ran away to not discuss answers.',
  'Gone on IB grade predictor right after exams and been a little too generous',
  'Listened religiously to Melvin Fung',
  'Bladder-trained',
  'Brought 12+ pencils into exams',
  'Brought 2+ calculators into exams',
  'Used the phrase "to what extent" in casual conversation.',
  `Heard someone say "IB can't be that hard."`,
  'Got irrationally angry when someone said that.',
  'Said "I should have done A-levels/AP instead."',
  'Cried, nearly cried, or wanted to cry because of IB.',
  'Compared IB to another curriculum and felt robbed.',
  'Explained IB to someone and made it sound worse than it is.',
  'Slept fewer than four hours because of IB.',
  'Drank coffee or energy drinks mainly to survive IB.',
  `Said "I'll fix my sleep schedule after exams."`,
  'Said "IB made me better at time management" while actively procrastinating.',
  'Claimed you were "basically done" when you were not.',
  'Took illicit drugs to attain higher performance in your IB exams',
  'Took illicit drugs to relax after IB',
  'Finished IB and still felt like you had forgotten to submit something.',
]

const MAX_SCORE = IB_QUESTIONS.length

const QUESTIONS = IB_QUESTIONS.map((text, index) => ({
  id: index + 1,
  text,
}))

const createInitialCheckedState = () => Array(MAX_SCORE + 1).fill(false)
const getInitialScore = () => {
  const scoreParam = new URLSearchParams(window.location.search).get('score')
  const parsedScore = Number.parseInt(scoreParam ?? '', 10)

  if (Number.isNaN(parsedScore) || parsedScore < 0 || parsedScore > MAX_SCORE) {
    return null
  }

  return parsedScore
}

function App() {
  const [checkedItems, setCheckedItems] = useState(createInitialCheckedState)
  const [score, setScore] = useState(getInitialScore)
  const [copiedLink, setCopiedLink] = useState(false)

  const handleToggle = (id) => {
    setCheckedItems((currentItems) => {
      const nextItems = [...currentItems]
      nextItems[id] = !nextItems[id]
      return nextItems
    })
    setScore(null)
  }

  const syncScoreInUrl = (nextScore) => {
    const url = new URL(window.location.href)

    if (nextScore === null) {
      url.searchParams.delete('score')
    } else {
      url.searchParams.set('score', String(nextScore))
    }

    window.history.replaceState({}, '', url)
  }

  const handleCalculateScore = () => {
    const selectedCount = checkedItems.slice(1).filter(Boolean).length
    const nextScore = MAX_SCORE - selectedCount

    setScore(nextScore)
    syncScoreInUrl(nextScore)
    setCopiedLink(false)
  }

  const handleReset = () => {
    setCheckedItems(createInitialCheckedState())
    setScore(null)
    syncScoreInUrl(null)
    setCopiedLink(false)
  }

  const getShareUrl = () => window.location.href

  const getShareMessage = () => `I scored ${score} on the IB Purity Test.`

  const handleCopyLink = async () => {
    const shareUrl = getShareUrl()

    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedLink(true)
      window.setTimeout(() => {
        setCopiedLink(false)
      }, 2200)
    } catch {
      window.prompt('Copy this link:', shareUrl)
    }
  }

  const handleShareByText = () => {
    const smsUrl = `sms:?&body=${encodeURIComponent(
      `${getShareMessage()} ${getShareUrl()}`,
    )}`

    window.location.href = smsUrl
  }

  const handleShareOnX = () => {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      `${getShareMessage()} ${getShareUrl()}`,
    )}`

    window.open(tweetUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="page">
      <main className="content">
        <header className="banner">
          <img
            src={BANNER_IMAGE}
            alt="Rice Purity Test banner"
            className="banner-image"
          />
        </header>

        {score === null ? (
          <>
            <section className="intro-block" aria-label="Introduction">
              <p className="intro">
                “The IB Purity Test has historically served as a segue from pre-DP
                innocence to true Diploma Programme survival.
                <br />
                It is a voluntary opportunity for IB students to bond, reflect, and track
                the gradual erosion
                <br />
                of their sanity throughout CAS, TOK, the EE, IAs, and exam season.”
              </p>

              <p className="caution">
                “Caution: This is not a bucket list. Completion of all items on
                this test will likely result in failing the IB or severe mental distress.”
              </p>
            </section>

            <section className="checklist" aria-label="Purity test checklist">
              <ol className="checklist-list">
                {QUESTIONS.map((question) => {
                  const checkboxId = `question-${question.id}`

                  return (
                    <li
                      key={question.id}
                      className="checklist-row"
                    >
                      <span className="checklist-number">{question.id}.</span>
                      <input
                        id={checkboxId}
                        type="checkbox"
                        className="checklist-checkbox"
                        checked={checkedItems[question.id]}
                        onChange={() => handleToggle(question.id)}
                      />
                      <label
                        htmlFor={checkboxId}
                        className="checklist-text"
                      >
                        {question.text}
                      </label>
                    </li>
                  )
                })}
              </ol>
            </section>

            <div className="action-buttons">
              <button
                type="button"
                className="action-button"
                onClick={handleCalculateScore}
              >
                Calculate My Score!
              </button>
              <button
                type="button"
                className="action-button"
                onClick={handleReset}
              >
                Clear checkboxes
              </button>
            </div>
          </>
        ) : (
          <section className="result-view" aria-label="Purity test score">
            <section className="intro-block intro-block-result" aria-label="Results introduction">
              <p className="intro">
                “The IB Purity Test has historically served as a segue from pre-DP
                innocence to true Diploma Programme survival.
                <br />
                It is a voluntary opportunity for IB students to bond, reflect, and track
                the gradual erosion
                <br />
                of their sanity throughout CAS, TOK, the EE, IAs, and exam season.”
              </p>

              <p className="caution">
                “Caution: This is not a bucket list. Completion of all items on
                this test will likely result in failing the IB or severe mental distress.”
              </p>
            </section>

            <div className="score-panel">
              <p className="score-label">Your score:</p>
              <p className="score-value">{score}</p>
            </div>

            <div className="result-actions">
              <button
                type="button"
                className="action-button action-button-result"
                onClick={handleReset}
              >
                Take again!
              </button>
              <button
                type="button"
                className="action-button action-button-result"
                onClick={handleCopyLink}
              >
                {copiedLink ? 'Copied!' : 'Copy Link'}
              </button>
              <button
                type="button"
                className="action-button action-button-result"
                onClick={handleShareByText}
              >
                Share via Text
              </button>
              <button
                type="button"
                className="action-button action-button-result"
                onClick={handleShareOnX}
              >
                Share on X
              </button>
            </div>

            <div className="result-footer">
              <p className="result-thanks">Thank you for your submission!</p>
              <p className="result-credit">
                The IB Purity Test was created for this project and is inspired by the{' '}
                <a
                  href="https://ricepuritytest.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Rice Purity Test
                </a>
                .
              </p>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
