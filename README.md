# C# Exercises

A collection of C# and .NET fundamentals exercises, including a garage project. The repository includes the solution, exercise projects, and supporting materials.

## Ovn5: The Wacky Garage

The [browser version](https://jonnywdeveloper.github.io/CSharpExercises/Ovn5/) is a static HTML, CSS and JavaScript adaptation of the Ovn5 console garage. Create a garage, park and remove vehicles, filter or search the inventory, and load the original sample vehicles. Creating a garage or loading samples replaces the current inventory after confirmation.

The original program does not use an API, so the browser version needs no backend. It saves the garage in this browser's local storage; data is not shared across browsers or devices and can be lost when browser data is cleared. If storage is unavailable or full, changes are not saved and an error is shown.

To run locally, serve the repository with a static server, for example `python3 -m http.server` from the repository root, then visit `http://localhost:8000/Ovn5/`. Run the garage logic tests with `node --test Ovn5/garage.test.mjs` (Node.js 18 or later).
