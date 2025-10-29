export default function Item({ item, onDeleteItem, onUpdateItem }) {
  const style = item.packed ? { textDecoration: "line-through" } : {};
  return (
    <li>
      <input
        type="checkbox"
        value={item.packed}
        checked={item.packed}
        onChange={() => {
          onUpdateItem(item.id);
        }}
      />
      <span style={style}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => onDeleteItem(item.id)}>❌</button>
    </li>
  );
}
