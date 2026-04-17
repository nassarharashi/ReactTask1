import HelloComponent from './components/HelloComponent'
import UserCard from './components/UserCard'
import Counter from './components/Counter'
import CounterWithReset from './components/CounterWithReset'
import ToggleButton from './components/ToggleButton'
import ShowHide from './components/ShowHide'
import ProductList from './components/ProductList'
import AvailableItems from './components/AvailableItems'
import SearchList from './components/SearchList'
import AddItemList from './components/AddItemList'
import DeleteItemList from './components/DeleteItemList'
import InlineEditList from './components/InlineEditList'

function ChallengeCard({ title, children }) {
  return (
    <section className="challenge-card">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <h1>React Practice Challenges (1-12)</h1>
        <p>All challenges are implemented with functional components and hooks.</p>
      </header>

      <ChallengeCard title="1. Hello Component">
        <HelloComponent />
      </ChallengeCard>

      <ChallengeCard title="2. User Card with Props">
        <UserCard name="Nassar Harashi" title="Frontend Developer" />
      </ChallengeCard>

      <ChallengeCard title="3. Counter using useState">
        <Counter />
      </ChallengeCard>

      <ChallengeCard title="4. Counter with Reset">
        <CounterWithReset />
      </ChallengeCard>

      <ChallengeCard title="5. Toggle ON/OFF">
        <ToggleButton />
      </ChallengeCard>

      <ChallengeCard title="6. Show / Hide Paragraph">
        <ShowHide />
      </ChallengeCard>

      <ChallengeCard title="7. Render List with map">
        <ProductList />
      </ChallengeCard>

      <ChallengeCard title="8. Filter Available Items">
        <AvailableItems />
      </ChallengeCard>

      <ChallengeCard title="9. Search Inside List">
        <SearchList />
      </ChallengeCard>

      <ChallengeCard title="10. Add Item to List">
        <AddItemList />
      </ChallengeCard>

      <ChallengeCard title="11. Delete Item from List">
        <DeleteItemList />
      </ChallengeCard>

      <ChallengeCard title="12. Inline Edit Item">
        <InlineEditList />
      </ChallengeCard>
    </main>
  )
}

export default App
