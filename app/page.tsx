import { Fragment } from "react";
import { conditions, groupOf, items, rupees, type Item } from "./items";

const count = (group: string) => items.filter((item) => groupOf(item.condition) === group).length;

const choices = [
  { value: "all", label: "All", count: items.length },
  { value: "new", label: "New", count: count("new") },
  { value: "used", label: "Used", count: count("used") },
];

function Laptop() {
  return (
    <svg viewBox="30 36 300 216" aria-hidden="true">
      <ellipse cx="180" cy="238" rx="150" ry="9" fill="#8B97A9" />
      <path d="M84 40h192a8 8 0 0 1 8 8v142H76V48a8 8 0 0 1 8-8z" fill="#2B3445" />
      <path d="M88 52h184v126H88z" fill="#3E5F92" />
      <path d="M88 178l74-62 40 34 28-22 42 50z" fill="#7F9CC7" />
      <circle cx="232" cy="82" r="12" fill="#DCE6F4" />
      <path d="M76 190h208l34 40a6 6 0 0 1-5 8H47a6 6 0 0 1-5-8z" fill="#5B6679" />
      <path d="M92 198h176l14 18H78z" fill="#2B3445" />
      <path d="M150 221h60l4 9h-68z" fill="#7C889C" />
    </svg>
  );
}

function Card({ item }: { item: Item }) {
  const group = groupOf(item.condition);
  return (
    <li className="card" data-group={group}>
      <Laptop />
      <div>
        <h2>{item.name}</h2>
        <p className="price">{rupees(item.price)}</p>
        <p className="condition">{group === "used" ? `Used · ${conditions[item.condition]}` : conditions.new}</p>
        {item.fault && <p className="fault">{item.fault}</p>}
        <p>{item.warranty}</p>
        <p>Not checked</p>
      </div>
    </li>
  );
}

// The buttons are plain radio inputs, and the small <style> below hides the other cards.
// So they work with no script and no style file. The inputs must stay before the list, in the same parent.
export default function Home() {
  return (
    <>
      <p className="notice">Test site. Everything here is made up.</p>
      <main>
        <h1>Buy and sell anything, new or used.</h1>
        <style>{`#new:checked ~ ul [data-group="used"], #used:checked ~ ul [data-group="new"] { display: none }`}</style>
        <fieldset>
          <legend>Show</legend>
          {choices.map(({ value, label, count }) => (
            <Fragment key={value}>
              <input type="radio" name="show" id={value} value={value} defaultChecked={value === "all"} />
              <label htmlFor={value}>
                {`${label} ${count}`}
              </label>
            </Fragment>
          ))}
          <p className="help">Used includes open box and refurbished.</p>
          <ul>
            {items.map((item) => (
              <Card key={item.id} item={item} />
            ))}
          </ul>
        </fieldset>
      </main>
    </>
  );
}
