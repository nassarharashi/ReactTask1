# React Practice Challenges (1-25)

This project is a beginner-friendly React + Vite app that implements 25 React practice challenges in one page.

- Tech stack: React, Vite, JavaScript
- Component style: Functional components only
- State and logic: React hooks (`useState`, `useEffect`, `useMemo`)
- UI: Simple custom CSS (no external UI libraries)

## Implemented Challenges

1. Hello Component
2. User Card with Props
3. Counter using useState
4. Counter with Reset
5. Toggle ON/OFF
6. Show / Hide Paragraph
7. Render List with map
8. Filter Available Items
9. Search Inside List
10. Add Item to List
11. Delete Item from List
12. Inline Edit Item
13. Todo List with Checkbox
14. Character Counter Input
15. Simple Form Submit
16. Basic Validations
17. Select Dropdown + Result
18. Tabs Component
19. Simple Modal
20. Countdown Timer
21. Fetch API Data
22. Simple Pagination
23. Sorting List
24. useMemo Optimization
25. Custom Hook: useLocalStorage

## Project Structure

```text
src/
	components/
		HelloComponent.jsx
		UserCard.jsx
		Counter.jsx
		CounterWithReset.jsx
		ToggleButton.jsx
		ShowHide.jsx
		ProductList.jsx
		AvailableItems.jsx
		SearchList.jsx
		AddItemList.jsx
		DeleteItemList.jsx
		InlineEditList.jsx
		TodoList.jsx
		CharacterCounter.jsx
		SimpleForm.jsx
		FormValidation.jsx
		LevelSelect.jsx
		TabsComponent.jsx
		ModalComponent.jsx
		CountdownTimer.jsx
		FetchPosts.jsx
		PaginationList.jsx
		SortableList.jsx
		MemoSearchList.jsx
		ThemeStorageDemo.jsx
	hooks/
		useLocalStorage.js
	App.jsx
	main.jsx
	index.css
```

## Getting Started

If you are creating the project from scratch:

```bash
npm create vite@latest
npm install
npm run dev
```

If this repository is already cloned:

```bash
npm install
npm run dev
```

Open the local URL shown in terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

## Notes

- All challenges are rendered in order inside `App.jsx`.
- State updates are handled immutably.
- Challenge 25 demonstrates a reusable custom hook with `localStorage` using `JSON.parse` and `JSON.stringify`.
