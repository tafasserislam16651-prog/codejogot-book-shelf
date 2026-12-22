
# CodeJogot Book Shelf

A React-based Book Shelf application.

## Features

1. Component and Import/Export
2. JSX and JavaScript
3. Props
4. Rendering List using map()
5. Category filtering using filter()
6. State management using useState()
7. Reading list functionality
8. Stock availability status
9. Responsive design

## Technologies

- HTML
- CSS
- JavaScript
- React
- Vite

## Installation

Run the following commands:

npm install

npm run dev

## State as a Snapshot

Given code:

const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  alert(count);
}

### Answer:

The alert shows the previous value of count.

The page shows the updated value after React
renders the component again.

For example:

First click:
Alert shows 0.
Page shows 1.

Second click:
Alert shows 1.
Page shows 2.

### Why?

React state works as a snapshot.

The count variable inside the current event
handler keeps its previous value.

setCount() requests an update for the next
render, but it does not immediately change
the current count variable.

Therefore, alert(count) displays the old value,
while the page displays the updated value.
