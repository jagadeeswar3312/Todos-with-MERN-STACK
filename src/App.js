// File: src/App.js
import React, { Component } from 'react'; // Import Component
import './App.css';

// The API base URL will be proxied from http://localhost:3000 to http://localhost:5000
const API_BASE = "/api";

class App extends Component { // Use the 'class' keyword
  // 1. The constructor sets up the initial state
  constructor() {
    super(); // Always call super() first in a constructor

    this.state = {
      todos: [],
      newTodo: ""
    };
  }

  // 2. componentDidMount is a lifecycle method that runs once after the component is added to the page.
  // It's the perfect place to fetch initial data.
  componentDidMount() {
    this.GetTodos();
  }

  // 3. All functions are now methods of the class. We use arrow functions to automatically handle 'this' binding.
  GetTodos = () => {
    fetch(API_BASE + '/todos')
      .then(res => res.json())
      .then(data => this.setState({ todos: data })) // Use this.setState to update state
      .catch(err => console.error("Error: ", err));
  }

  addTodo = async () => {
    // Access state with 'this.state'
    if (!this.state.newTodo.trim()) return;

    const data = await fetch(API_BASE + "/todos/new", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: this.state.newTodo })
    }).then(res => res.json());

    // Update the state with the new data
    this.setState({
      todos: [...this.state.todos, data],
      newTodo: "" // Also clear the input field
    });
  }

  deleteTodo = async (id) => {
    await fetch(API_BASE + '/todos/delete/' + id, { method: "DELETE" });

    // Update state by filtering the deleted item out
    this.setState({
      todos: this.state.todos.filter(todo => todo._id !== id)
    });
  }

  toggleComplete = async (id) => {
    const data = await fetch(API_BASE + '/todos/toggle/' + id).then(res => res.json());

    // Update state by mapping over the array and changing the correct item
    this.setState({
      todos: this.state.todos.map(todo => {
        if (todo._id === data._id) {
          todo.completed = data.completed;
        }
        return todo;
      })
    });
  }

  // 4. The render method is required and returns the JSX to be displayed.
  render() {
    return (
      <div className="App">
        <h1>Hello from Anantapur!</h1>
        <h4>Your To-Do List ({new Date().toLocaleDateString()})</h4>
        <div className="add-todo-form">
          <input
            type="text"
            className="todo-input"
            // We read the value from state and update it on change
            onChange={e => this.setState({ newTodo: e.target.value })}
            value={this.state.newTodo}
            placeholder="Enter a new task..."
          />
          {/* We call class methods using 'this' */}
          <button className="add-btn" onClick={this.addTodo}>Add Task</button>
        </div>
        <div className="todos">
          {/* We read the todos array from state */}
          {this.state.todos.map(todo => (
            <div className={"todo" + (todo.completed ? " is-complete" : "")} key={todo._id}>
              <div className="text" onClick={() => this.toggleComplete(todo._id)}>{todo.title}</div>
              <button className="delete-todo" onClick={() => this.deleteTodo(todo._id)}>x</button>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default App;