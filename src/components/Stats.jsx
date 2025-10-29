export default function Stats({ items }) {
  if (!items.length)
    return (
      <footer className="stats">
        <p>
          <em>Start adding some items to your packing list!</em>
        </p>
      </footer>
    );
  const numItems = items.length;
  const packedItems = items.filter((item) => item.packed).length;
  const percPacked = Math.round((packedItems / numItems) * 100);
  return (
    <footer className="stats">
      <em>
        {percPacked === 100
          ? "You got everything, ready to go! ✈"
          : `You have ${numItems} items in your list, and you already packed ${packedItems}. (${percPacked}%) `}
      </em>
    </footer>
  );
}
