const container = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child1" }, [
    React.createElement("h1", {}, "h1 from pure react"),
    React.createElement("h2", {}, "h2 from pure react"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h3", {}, "h1 from pure react"),
    React.createElement("h4", {}, "h2 from pure react"),
  ]),
]);
const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(container)
