import { useState } from "react";

function Logo() {
  const title = "MY TRAVEL LIST";

  return (
    <header className="board">
      <div className="board-top">
        <span>DEPARTURES</span>
        <span>GATE 7</span>
      </div>
      <h1 className="flaps" aria-label="My Travel List">
        {title.split("").map((letter, i) =>
          letter === " " ? (
            <span className="flap-gap" key={i}></span>
          ) : (
            <span className="flap" key={i}>
              {letter}
            </span>
          )
        )}
      </h1>
    </header>
  );
}

function Form({ onAddItems }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    if (!description.trim()) return;

    const newItem = {
      id: Date.now(),
      description: description.trim(),
      quantity,
      packed: false,
    };

    onAddItems(newItem);

    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="checkin" onSubmit={handleSubmit}>
      <h3 className="checkin-title">Check-in desk</h3>
      <p className="checkin-sub">What do you need to pack?</p>

      <label className="label">QTY</label>
      <select
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      >
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
      </select>

      <label className="label">ITEM</label>
      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="checkin-btn">Add to bag</button>
    </form>
  );
}

function PackingList({ items, onDeleteItem, onToggleItem }) {
  return (
    <div className="list">
      {items.length === 0 ? (
        <p className="empty">No boarding passes yet. Check in your first item.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <Item
              item={item}
              key={item.id}
              onDeleteItem={onDeleteItem}
              onToggleItem={onToggleItem}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

function Item({ item, onDeleteItem, onToggleItem }) {
  return (
    <li className="pass">
      <div className="pass-main">
        <p className="label">PASSENGER ITEM</p>
        <p
          className="pass-name"
          style={item.packed ? { textDecoration: "line-through" } : {}}
        >
          {item.description}
        </p>
        <label className="pass-check">
          <input
            type="checkbox"
            checked={item.packed}
            onChange={() => onToggleItem(item.id)}
          />
          Packed
        </label>
        {item.packed && <span className="stamp">PACKED</span>}
      </div>

      <div className="pass-stub">
        <p className="label stub-label">QTY</p>
        <p className="stub-qty">{item.quantity}</p>
        <button
          className="delete-btn"
          onClick={() => onDeleteItem(item.id)}
          aria-label="Delete item"
        >
          ✕
        </button>
      </div>
    </li>
  );
}

function Stats({ items }) {
  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage =
    numItems === 0 ? 0 : Math.round((numPacked / numItems) * 100);

  let status = `BOARDING ${percentage}%`;
  if (numItems === 0) status = "AWAITING CHECK-IN";
  else if (percentage === 100) status = "READY FOR TAKEOFF";

  // 20 segments, each one is 5%
  const segments = Array.from({ length: 20 }, (_, i) => i < percentage / 5);

  return (
    <footer className="stats">
      <div className="stats-top">
        <span>FLIGHT STATUS</span>
        <span>{status}</span>
      </div>

      <div className="progress">
        {segments.map((filled, i) => (
          <span key={i} className={filled ? "seg filled" : "seg"}></span>
        ))}
      </div>

      <em>
        {numItems === 0
          ? "Start adding some items to your packing list"
          : percentage === 100
          ? "You got everything! Ready to take off ✈️"
          : `You have ${numItems} items in the list. You already packed ${numPacked} (${percentage}%).`}
      </em>
    </footer>
  );
}

function App() {
  const [items, setItems] = useState([]);

  function handleAddItems(item) {
    setItems((items) => [...items, item]);
  }

  function handleDeleteItem(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }

  function handleToggleItem(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  return (
    <div className="app">
      <Logo />
      <main className="terminal">
        <Form onAddItems={handleAddItems} />
        <PackingList
          items={items}
          onDeleteItem={handleDeleteItem}
          onToggleItem={handleToggleItem}
        />
      </main>
      <Stats items={items} />
    </div>
  );
}

export default App;