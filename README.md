# Reacttasks

## React Task Projects

This repository contains five React practice applications built with Create React App, React 19, React DOM, and custom CSS.

### Task 1 — Greeting Dashboard

**Folder:** [`react-task1`](./react-task1)

A responsive dashboard that shows a morning, afternoon, or evening greeting according to the current time. It also displays the current date and time in Indian locale format and changes the card style based on the time of day.

**Main concepts:** React rendering, JavaScript `Date`, conditional logic, inline styles, CSS layout, and responsive design.

### Task 2 — FoodieHub Food Delivery Website

**Folder:** [`react-task2`](./react-task2)

A food delivery interface containing a navigation bar, hero search banner, categories, top ten dishes, popular dishes, offers, and footer. It demonstrates a component-based layout using reusable cards and external food images.

**Main components:** `Navbar`, `Banner`, `Categories`, `TopDishCard`, `FoodCard`, `Offers`, and `Footer`.

**Main concepts:** Component composition, props, arrays, `map()` rendering, JSX, reusable UI components, and CSS.

### Task 3 — Movie Card Gallery

**Folder:** [`react-task3`](./react-task3)

A superhero movie gallery that renders movie information from an array of objects. Each movie card includes an image, title, year, duration, and category.

**Main concepts:** Props, dynamic list rendering, reusable components, `key` values, responsive CSS Grid, and external images.

### Task 4 — Counter Dashboard

**Folder:** [`react-task4`](./react-task4)

A state-based counter built with a React class component. It provides increment, decrement, and reset actions. The decrement button is disabled when the count reaches zero.

**Main concepts:** Class components, `constructor`, `this.state`, `setState`, event handlers, functional state updates, and conditional disabling.

### Task 5 — Instagram-Style Post Card

**Folder:** [`react-task5`](./react-task5)

An Instagram-inspired post card that displays profile information, a post image, caption, comment information, and interactive like controls. Users can like or unlike the post through a button or by double-clicking the image.

**Main concepts:** Function components, React Hooks (`useState`), event handling, props, conditional rendering, and responsive CSS.

## Technologies Used

- React 19
- React DOM
- Create React App / `react-scripts`
- JavaScript ES6+
- JSX
- HTML5
- CSS3
- React Testing Library
- Jest
- Web Vitals

## Run a Project

```bash
cd react-task1
npm install
npm start
```

Replace `react-task1` with `react-task2`, `react-task3`, `react-task4`, or `react-task5` to run another project.

Create a production build with:

```bash
npm run build
```
