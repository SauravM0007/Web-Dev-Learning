// let ctr = 0;
// function callback() {
//   //   console.log(ctr);
//   document.querySelectorAll("h4")[1].innerHTML = ctr;
//   ctr = ctr + 1;
// }
// setInterval(callback, 1000);

// function deleteTodo(index) {
//   const element = document.getElementById("todo-" + index);
//   element.parentNode.removeChild(element);
// }
// Or
// function deleteRandomTodo() {
//   const element = document.querySelector("h4");
//   const parentElement = element.parentNode;
//   parentElement.removeChild(element);
// }

function addElement() {
  const newEl = document.createElement("div");
  const newContent = document.createTextNode(
    "This element is create dynamically by me in Js file.",
  );
  newEl.appendChild(newContent);

  const currentDiv = document.getElementById("div1");
  document.body.insertBefore(newEl, currentDiv);
}
addElement();
