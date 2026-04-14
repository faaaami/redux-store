// Import Redux
const { createStore } = require("redux");

// Step 1: Create Reducer
function counterReducer(state = { count: 0 }, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };

    case "DECREMENT":
      return { count: state.count - 1 };

    default:
      return state;
  }
}

// Step 2: Create Store
const store = createStore(counterReducer);

// Step 3: Subscribe (listen to changes)
store.subscribe(() => {
  console.log("Updated State:", store.getState());
});

// Step 4: Dispatch Actions
store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "INCREMENT" });
store.dispatch({ type: "DECREMENT" });