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
import TodoList from './components/TodoList'
import CharacterCounter from './components/CharacterCounter'
import SimpleForm from './components/SimpleForm'
import FormValidation from './components/FormValidation'
import LevelSelect from './components/LevelSelect'
import TabsComponent from './components/TabsComponent'
import ModalComponent from './components/ModalComponent'
import CountdownTimer from './components/CountdownTimer'
import FetchPosts from './components/FetchPosts'
import PaginationList from './components/PaginationList'
import SortableList from './components/SortableList'
import MemoSearchList from './components/MemoSearchList'
import ThemeStorageDemo from './components/ThemeStorageDemo'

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
        <h1>React Practice Challenges (1-25)</h1>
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

      <ChallengeCard title="Challenge 13: Todo List with Checkbox">
        <TodoList />
      </ChallengeCard>

      <ChallengeCard title="Challenge 14: Character Counter Input">
        <CharacterCounter />
      </ChallengeCard>

      <ChallengeCard title="Challenge 15: Simple Form Submit">
        <SimpleForm />
      </ChallengeCard>

      <ChallengeCard title="Challenge 16: Basic Validations">
        <FormValidation />
      </ChallengeCard>

      <ChallengeCard title="Challenge 17: Select Dropdown + Result">
        <LevelSelect />
      </ChallengeCard>

      <ChallengeCard title="Challenge 18: Tabs Component">
        <TabsComponent />
      </ChallengeCard>

      <ChallengeCard title="Challenge 19: Simple Modal">
        <ModalComponent />
      </ChallengeCard>

      <ChallengeCard title="Challenge 20: Countdown Timer">
        <CountdownTimer />
      </ChallengeCard>

      <ChallengeCard title="Challenge 21: Fetch API Data">
        <FetchPosts />
      </ChallengeCard>

      <ChallengeCard title="Challenge 22: Simple Pagination">
        <PaginationList />
      </ChallengeCard>

      <ChallengeCard title="Challenge 23: Sorting List">
        <SortableList />
      </ChallengeCard>

      <ChallengeCard title="Challenge 24: useMemo Optimization">
        <MemoSearchList />
      </ChallengeCard>

      <ChallengeCard title="Challenge 25: Custom Hook useLocalStorage">
        <ThemeStorageDemo />
      </ChallengeCard>
    </main>
  )
}

export default App
