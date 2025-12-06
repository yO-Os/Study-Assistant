import { useState, useEffect } from 'react'
import './index.css'

function App() {
  const [decks, setDecks] = useState(() => {
    const saved = localStorage.getItem('sa_decks')
    return saved ? JSON.parse(saved) : [
      { id: 1, Title: 'React Basics', Description: 'Core concepts of React' },
      { id: 2, Title: 'JavaScript ES6', Description: 'Modern JS features' }
    ]
  })

  // Group cards by Deck ID object: { [deckId]: [cards...] }
  const [allCards, setAllCards] = useState(() => {
    const saved = localStorage.getItem('sa_cards')
    return saved ? JSON.parse(saved) : {
      1: [
        { id: 101, Question: 'What is a Component?', Answer: 'A reusable UI building block.' },
        { id: 102, Question: 'What is useState?', Answer: 'A Hook to add state to function components.' }
      ],
      2: [
        { id: 201, Question: 'What is let?', Answer: 'Block scoped variable declaration.' },
        { id: 202, Question: 'What is const?', Answer: 'Block scoped constant.' }
      ]
    }
  })

  const [currentDeckId, setCurrentDeckId] = useState(null)
  const [cardIndex, setCardIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [isLightMode, setIsLightMode] = useState(false)

  // Stats for the current session
  const [sessionReviewed, setSessionReviewed] = useState(0)

  // Modal & Edit states
  const [showDeckModal, setShowDeckModal] = useState(false)
  const [newDeckTitle, setNewDeckTitle] = useState('')
  const [newDeckDesc, setNewDeckDesc] = useState('')

  // Deck Edit states (sidebar)
  const [editDeckTitle, setEditDeckTitle] = useState('')
  const [editDeckDesc, setEditDeckDesc] = useState('')

  // Input states for new card
  const [newQ, setNewQ] = useState('')
  const [newA, setNewA] = useState('')

  // Persistence
  useEffect(() => {
    localStorage.setItem('sa_decks', JSON.stringify(decks))
  }, [decks])

  useEffect(() => {
    localStorage.setItem('sa_cards', JSON.stringify(allCards))
  }, [allCards])

  // Sync edit inputs when deck changes
  useEffect(() => {
    if (currentDeckId) {
      const d = decks.find(dk => dk.id === currentDeckId)
      if (d) {
        setEditDeckTitle(d.Title)
        setEditDeckDesc(d.Description)
      }
    } else {
      setEditDeckTitle('')
      setEditDeckDesc('')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentDeckId]) // Only run when ID changes, not when internal details update to avoid loop if we add auto-save

  const currentDeck = decks.find(d => d.id === currentDeckId)
  const currentCards = currentDeckId ? (allCards[currentDeckId] || []) : []

  // Theme Toggle
  const toggleTheme = () => {
    setIsLightMode(!isLightMode)
    if (!isLightMode) {
      document.body.classList.add('light')
    } else {
      document.body.classList.remove('light')
    }
  }

  const handleNext = () => {
    if (cardIndex < currentCards.length - 1) {
      setCardIndex(prev => prev + 1)
      setIsFlipped(false)
      setSessionReviewed(prev => prev + 1)
    } else {
      setCardIndex(0)
      setIsFlipped(false)
      setSessionReviewed(0)
      alert("You've reached the end of the deck, starting over.")
    }
  }

  const handlePrev = () => {
    if (cardIndex > 0) {
      setCardIndex(prev => prev - 1)
      setIsFlipped(false)
    }
  }

  const handleFlip = () => setIsFlipped(!isFlipped)

  const SelectDeck = (id) => {
    setCurrentDeckId(id)
    setCardIndex(0)
    setIsFlipped(false)
    setSessionReviewed(0)
  }

  const handleAddDeck = () => {
    if (!newDeckTitle) return
    const newId = Date.now()
    const newDeck = { id: newId, Title: newDeckTitle, Description: newDeckDesc }
    setDecks([...decks, newDeck])
    setAllCards({ ...allCards, [newId]: [] })
    setNewDeckTitle('')
    setNewDeckDesc('')
    setShowDeckModal(false)
    SelectDeck(newId)
  }

  const handleDeleteDeck = (e, id) => {
    e.stopPropagation()
    if (!window.confirm("Are you sure you want to delete this deck?")) return
    setDecks(decks.filter(d => d.id !== id))
    const newCards = { ...allCards }
    delete newCards[id]
    setAllCards(newCards)
    if (currentDeckId === id) {
      setCurrentDeckId(null)
    }
  }

  const handleSaveDeckDetails = () => {
    if (!currentDeckId) return
    setDecks(prev => prev.map(d =>
      d.id === currentDeckId
        ? { ...d, Title: editDeckTitle, Description: editDeckDesc }
        : d
    ))
    alert('Deck updated!')
  }

  const handleAddCard = () => {
    if (!currentDeckId) {
      alert('Select a deck first!')
      return
    }
    if (!newQ || !newA) {
      alert('Please enter both question and answer')
      return
    }
    const newCard = { id: Date.now(), Question: newQ, Answer: newA }
    const updatedDeckCards = [...(allCards[currentDeckId] || []), newCard]

    setAllCards({
      ...allCards,
      [currentDeckId]: updatedDeckCards
    })
    setNewQ('')
    setNewA('')
  }

  const handleDeleteCard = () => {
    if (!currentDeckId || currentCards.length === 0) return
    const cardId = currentCards[cardIndex].id

    const updatedDeckCards = currentCards.filter(c => c.id !== cardId)
    setAllCards({
      ...allCards,
      [currentDeckId]: updatedDeckCards
    })

    // Adjust index if we deleted the last card
    if (cardIndex >= updatedDeckCards.length) {
      setCardIndex(Math.max(0, updatedDeckCards.length - 1))
    }
    setIsFlipped(false)
  }

  return (
    <>
      <header>
        <h1>Flashcards Pro</h1>
        <div className="small muted">Smart study</div>
        <div className="toolbar">
          <button onClick={() => setShowDeckModal(true)} id="newDeckBtn">+ New Deck</button>
          <button id="importBtn" onClick={() => alert("Progress tracking coming soon!")}>Progress</button>
          <button id="themeBtn" onClick={toggleTheme}>
            {isLightMode ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
      </header>

      <div className="container">
        <aside className="panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <div><strong>Decks</strong></div>
          </div>

          <div className="controls">
            <input id="searchDeck" placeholder="Search decks..." />
            {/* <select id="sortDecks"><option value="recent">Recent</option><option value="name">Name</option></select> */}
          </div>

          <div className="deck-list" id="deckList">
            {decks.length === 0 ? <p className="muted small">No decks available. Create one!</p> : (
              decks.map(deck => (
                <div
                  key={deck.id}
                  className={`deck-item ${currentDeckId === deck.id ? 'active' : ''}`}
                  onClick={() => SelectDeck(deck.id)}
                >
                  <div>
                    <strong>{deck.Title}</strong>
                    <div className="small muted">{deck.Description}</div>
                  </div>
                  <div>
                    <button className="delete" onClick={(e) => handleDeleteDeck(e, deck.id)}>×</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <hr style={{ borderColor: 'var(--border)' }} />
          <div>
            <strong>Edit Deck</strong>
            <div className="form-row" style={{ marginTop: '8px' }}>
              <input
                id="deckTitle"
                placeholder="Deck title"
                value={editDeckTitle}
                onChange={e => setEditDeckTitle(e.target.value)}
                disabled={!currentDeckId}
              />
              <button id="saveDeck" onClick={handleSaveDeckDetails} disabled={!currentDeckId}>Save</button>
            </div>
            <label className="tiny muted">Description</label>
            <input
              id="deckTags"
              placeholder="Deck Description"
              value={editDeckDesc}
              onChange={e => setEditDeckDesc(e.target.value)}
              disabled={!currentDeckId}
            />
          </div>
        </aside>

        <main className="main">
          <div className="panel card-view">
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
              <div>
                <div id="currentDeckName" className="big">{currentDeck?.Title || '(No deck selected)'}</div>
                <div className="muted small" id="deckMeta">{currentDeck?.Description}</div>
              </div>
              <div className="actions">
                <button id="studyBtn" className={currentDeckId ? "primary" : ""}>Study</button>
                <button id="quizBtn">Quiz</button>
              </div>
            </div>

            <div id="cardArea" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '12px', flex: 1 }}>
              <div
                id="flashcard"
                className="flashcard"
                onClick={handleFlip}
                role="button"
                tabIndex="0"
                style={{ cursor: currentCards.length > 0 ? 'pointer' : 'default' }}
              >
                {!isFlipped ? (
                  <div className="front">
                    <div className="meta-row">
                      <div className="chip" id="tagChip">Card {currentCards.length > 0 ? cardIndex + 1 : 0}</div>
                    </div>
                    <div id="frontText" className="big" style={{ marginTop: '10px' }}>
                      {currentCards.length > 0
                        ? currentCards[cardIndex].Question
                        : (currentDeckId ? 'No cards in this deck. Add one below!' : 'Select a deck to begin')}
                    </div>
                    <div className="muted tiny" style={{ marginTop: '8px' }}>
                      {currentCards.length > 0 ? 'Click/Tap to flip' : ''}
                    </div>
                  </div>
                ) : (
                  <div className="back" id="answer">
                    <div id="backText" className="answer">
                      {currentCards[Math.min(cardIndex, currentCards.length - 1)]?.Answer}
                    </div>
                    <div style={{ marginTop: '20px' }} className="actions" onClick={(e) => e.stopPropagation()}>
                      <button className="easyBtn" onClick={handleNext} style={{ borderColor: 'var(--good)', color: 'var(--good)' }}>Easy</button>
                      <button className="hardBtn" onClick={handleNext} style={{ borderColor: 'var(--bad)', color: 'var(--bad)' }}>Hard</button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="statbar">
              <button onClick={handlePrev} disabled={!currentCards.length || cardIndex === 0}>&larr;</button>
              <div className="progressbar" title="progress">
                <div style={{ width: currentCards.length > 0 ? `${((cardIndex + 1) / currentCards.length) * 100}%` : '0%' }}></div>
              </div>
              <button onClick={handleNext} disabled={!currentCards.length}>&rarr;</button>

              <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px', alignItems: 'center' }}>

                {currentCards.length > 0 && (
                  <button className="delete" style={{ padding: '4px 8px', fontSize: '12px' }} onClick={handleDeleteCard}>Delete Card</button>
                )}
                <div id="statText" className="muted tiny" style={{ minWidth: '60px', textAlign: 'right' }}>
                  {currentCards.length > 0 ? `${cardIndex + 1} / ${currentCards.length}` : '0 / 0'}
                </div>
              </div>
            </div>

          </div>

          <div className="panel" id="sidePanel" style={{ marginTop: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}><strong>Add Cards</strong></div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px', marginBottom: '8px' }}>
              <input
                id="newQ"
                placeholder="Question"
                value={newQ}
                onChange={(e) => setNewQ(e.target.value)}
              />
            </div>
            <textarea
              id="newA"
              placeholder="Answer"
              rows="3"
              value={newA}
              onChange={(e) => setNewA(e.target.value)}
            ></textarea>
            <div style={{ marginTop: '8px' }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                <button id="addCardBtn" className="primary" onClick={handleAddCard}>Add Card</button>
                <button id="clearCards" onClick={() => { setNewQ(''); setNewA('') }}>Clear</button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {showDeckModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>New Deck</h2>
            <input
              placeholder="Deck Name"
              value={newDeckTitle}
              onChange={(e) => setNewDeckTitle(e.target.value)}
            />
            <input
              placeholder="Description"
              value={newDeckDesc}
              onChange={(e) => setNewDeckDesc(e.target.value)}
            />
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '16px' }}>
              <button className="primary" onClick={handleAddDeck}>Create</button>
              <button onClick={() => setShowDeckModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default App
